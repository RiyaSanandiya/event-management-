import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import Button from '../common/Button'

export default function UserLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition ${
      isActive ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-600'
    }`

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <NavLink to="/events" className="text-lg font-bold text-indigo-600">
            EventHub
          </NavLink>

          <nav className="hidden md:flex items-center gap-6">
            <NavLink to="/events" className={linkClass}>Events</NavLink>
            <NavLink to="/my-events" className={linkClass}>My Events</NavLink>
            <span className="text-sm text-slate-500">{user?.name}</span>
            <Button variant="secondary" size="sm" onClick={handleLogout}>Logout</Button>
          </nav>

          <button className="md:hidden text-slate-600" onClick={() => setMenuOpen(!menuOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t px-4 py-3 space-y-3 bg-white">
            <NavLink to="/events" className={linkClass} onClick={() => setMenuOpen(false)}>Events</NavLink>
            <NavLink to="/my-events" className={linkClass} onClick={() => setMenuOpen(false)}>My Events</NavLink>
            <p className="text-sm text-slate-500">{user?.name}</p>
            <Button variant="secondary" size="sm" onClick={handleLogout}>Logout</Button>
          </div>
        )}
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6">
        <Outlet />
      </main>
    </div>
  )
}
