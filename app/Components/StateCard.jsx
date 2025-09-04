export default function StatCard({ title, value }) {
  return (
    <div className="bg-white rounded-xl shadow p-6">
      <h2 className="text-sm font-medium text-gray-500">{title}</h2>
      <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
    </div>
  )
}