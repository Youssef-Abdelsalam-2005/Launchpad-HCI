import { Link, Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link to="/" className="text-[#2563EB] font-semibold text-lg tracking-tight">
            Launchpad
          </Link>
          <Link to="/" className="text-sm text-[#6B7280] hover:text-[#1F2937] transition-colors">
            Dashboard
          </Link>
        </div>
      </nav>
      <main className="max-w-4xl mx-auto px-6 py-10">
        <Outlet />
      </main>
    </div>
  )
}
