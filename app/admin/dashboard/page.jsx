import { prisma } from '@/lib/generated/prisma'
import StatCard from '../../Components/StateCard'
import Sidebar from '../../Components/Sidebar'

export default async function AdminDashboardPage() {
  const studentCount = await prisma.student.count()
  const resourceCount = await prisma.resource.count()

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="Total Students" value={0} />
          <StatCard title="Total Resources" value={0} />
          <StatCard title="Pending Reviews" value={0} /> {/* placeholder */}
          <StatCard title="Reports Today" value={0} />   {/* placeholder */}
        </div>

        {/* future: charts, tables, etc. */}
      </main>
    </div>
  )
}