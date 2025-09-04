export default function Sidebar() {
  return (
    <aside className="w-full md:w-64 bg-white shadow p-6 space-y-6">
      <h2 className="text-xl font-bold text-gray-800">SR-Hub Admin</h2>
      <nav className="space-y-2">
        <a href="/admin/dashboard" className="block px-3 py-2 rounded-md bg-indigo-50 text-indigo-700">Dashboard</a>
        <a href="/admin/students" className="block px-3 py-2 rounded-md hover:bg-gray-100">Students</a>
        <a href="/admin/resources" className="block px-3 py-2 rounded-md hover:bg-gray-100">Resources</a>
        {/* Quick access */}
        <a href="/lecturer/upload" className="block px-3 py-2 rounded-md hover:bg-gray-100">Upload Doc</a>
        <a href="/student/resources" className="block px-3 py-2 rounded-md hover:bg-gray-100">Browse Resources</a>
        <a href="/admin/settings" className="block px-3 py-2 rounded-md hover:bg-gray-100">Settings</a>
      </nav>
    </aside>
  )
}