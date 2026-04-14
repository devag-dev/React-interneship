import { useState } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import Home from './components/Home.jsx'
import About from './components/About.jsx'
import Report from './components/Report.jsx'
import AdminUsers from './components/AdminUsers.jsx'
import Register from './components/Register.jsx'

const NAV = [
  { to: '/',         label: 'Home',    icon: '🏠' },
  { to: '/report',   label: 'Report',  icon: '📊' },
  { to: '/admin',    label: 'Admin',   icon: '⚙️' },
  { to: '/register', label: 'Register',icon: '✨' },
  { to: '/about',    label: 'About',   icon: '💡' },
]

function NavLink({ to, label, icon }) {
  const { pathname } = useLocation()
  const active = pathname === to
  return (
    <Link
      to={to}
      className={`flex items-center gap-1.5 rounded-2xl px-4 py-2 text-sm font-medium transition-all duration-200
        ${active
          ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/30'
          : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'}`}
    >
      <span className="text-base leading-none">{icon}</span>
      {label}
    </Link>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#faf7f2]">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#faf7f2]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500 shadow-md shadow-amber-500/30 group-hover:scale-105 transition-transform duration-200">
              <span className="text-white font-display font-bold text-base leading-none">I</span>
            </div>
            <div className="hidden sm:block">
              <p className="font-display text-[11px] font-semibold uppercase tracking-widest text-amber-600">Internship</p>
              <p className="font-display text-sm font-bold text-stone-900 leading-tight">Dashboard</p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 md:flex">
            {NAV.map(n => <NavLink key={n.to} {...n} />)}
          </nav>

          {/* Mobile hamburger */}
          <button
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-600 md:hidden"
            onClick={() => setMenuOpen(v => !v)}
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen
                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="border-t border-stone-200 bg-[#faf7f2] px-4 pb-4 pt-2 md:hidden animate-fade-in">
            <div className="flex flex-col gap-1">
              {NAV.map(n => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium text-stone-700 hover:bg-stone-100"
                >
                  <span>{n.icon}</span>{n.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Main */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <Routes>
          <Route path="/"         element={<Home />} />
          <Route path="/about"    element={<About />} />
          <Route path="/report"   element={<Report />} />
          <Route path="/admin"    element={<AdminUsers />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-stone-200 bg-white/60 py-6 text-center text-xs text-stone-400">
        Internship Dashboard · Built with React &amp; Tailwind CSS
      </footer>
    </div>
  )
}
