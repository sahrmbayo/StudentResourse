import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  const startOfToday = new Date()
  startOfToday.setHours(0, 0, 0, 0)

  const [resourceCount, approvedCount, pendingCount, downloadsToday] = await Promise.all([
    prisma.resource.count(),
    prisma.resource.count({ where: { status: 'APPROVED' } }),
    prisma.resource.count({ where: { status: 'PENDING' } }),
    prisma.download.count({ where: { createdAt: { gte: startOfToday } } }),
  ])

  return NextResponse.json({ resourceCount, approvedCount, pendingCount, downloadsToday })
}