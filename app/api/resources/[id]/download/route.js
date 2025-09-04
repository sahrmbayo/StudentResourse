import { NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { prisma } from '@/lib/prisma'

export async function GET(request, { params }) {
  const { id } = params
  const resourceId = Number(id)
  if (Number.isNaN(resourceId)) {
    return NextResponse.json({ error: 'Invalid resource id' }, { status: 400 })
  }

  // Get current user (if any)
  const { userId } = auth()

  // Increment download count and fetch fileUrl in a single query
  const updated = await prisma.resource.update({
    where: { id: resourceId },
    data: { downloadCount: { increment: 1 } },
    select: { fileUrl: true },
  }).catch(() => null)

  if (!updated) {
    return NextResponse.json({ error: 'Resource not found' }, { status: 404 })
  }

  // Log download (userId may be null for anonymous)
  try {
    await prisma.download.create({
      data: {
        resourceId,
        userId: userId ?? null,
      },
    })
  } catch (e) {
    // Best-effort logging; do not block redirect on log errors
    console.error('Download log error:', e)
  }

  // Redirect to file URL (handles both absolute and site-relative paths)
  const target = new URL(updated.fileUrl, request.url)
  return NextResponse.redirect(target)
}
