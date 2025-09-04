// app/lecturer/upload/page.js
import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'
import { auth } from '@clerk/nextjs/server'

export default function LecturerUploadPage() {
  // Server action inside the same file
  async function uploadResource(formData) {
    'use server'

    const title = formData.get('title')
    const description = formData.get('description')
    const file = formData.get('file')
    const { userId } = auth()
    if (!userId) {
      throw new Error('Unauthorized')
    }

    // 1. Store file (example: write to public/uploads)
    const fileName = `${Date.now()}-${file.name}`
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)
    const fs = await import('fs/promises')
    await fs.writeFile(`./public/uploads/${fileName}`, buffer)

    // 2. Save record
    await prisma.resource.create({
      data: {
        title,
        description,
        fileUrl: `/uploads/${fileName}`,
        fileName: file.name,
        mimeType: file.type,
        sizeBytes: file.size,
        status: 'PENDING',
        uploadedById: userId,
      },
    })

    revalidatePath('/student/resources')
  }

  return (
    <div className="p-8 max-w-2xl">
      <h1 className="text-2xl font-bold mb-6">Upload New Document</h1>

      <form action={uploadResource} className="space-y-4">
        <div>
          <label className="block font-medium">Title</label>
          <input name="title" required className="w-full border rounded p-2" />
        </div>

        <div>
          <label className="block font-medium">Description</label>
          <textarea name="description" rows={3} className="w-full border rounded p-2" />
        </div>

        <div>
          <label className="block font-medium">File</label>
          <input name="file" type="file" required />
        </div>

        <button
          type="submit"
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
        >
          Upload
        </button>
      </form>
    </div>
  )
}