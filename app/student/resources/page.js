// app/student/resources/page.js
import { prisma } from '@/lib/prisma'

export default async function StudentResourcesPage() {
  const resources = await prisma.resource.findMany({
    where: { status: 'APPROVED' },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Available Resources</h1>

      {resources.length === 0 && <p>No resources yet.</p>}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {resources.map((r) => (
          <div key={r.id} className="bg-white rounded shadow p-4">
            <h2 className="text-lg font-semibold">{r.title}</h2>
            <p className="text-sm text-gray-600 mt-1">{r.description}</p>
            <a
              href={`/api/resources/${r.id}/download`}
              className="inline-block mt-4 bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
            >
              Download ({r.downloadCount})
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}