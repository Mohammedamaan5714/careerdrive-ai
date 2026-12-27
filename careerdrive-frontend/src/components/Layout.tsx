import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// ─── Custom Minimal Black & White Logo (Car + Resume Card + Lens) ───────────
const CareerDriveLogo = ({ className = 'w-8 h-8' }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="CareerDrive AI Logo"
  >
    <rect
      x="16"
      y="6"
      width="26"
      height="20"
      rx="4"
      fill="#FFFFFF"
      stroke="#111827"
      strokeWidth="3.2"
    />
    <line x1="22" y1="13" x2="36" y2="13" stroke="#111827" strokeWidth="2.8" strokeLinecap="round" />
    <line x1="22" y1="19" x2="32" y2="19" stroke="#111827" strokeWidth="2.8" strokeLinecap="round" />

    <path
      d="M12 36L17 26H35L40 36"
      fill="#FFFFFF"
      stroke="#111827"
      strokeWidth="3.2"
      strokeLinejoin="round"
    />
    <rect
      x="8"
      y="35"
      width="36"
      height="15"
      rx="5"
      fill="#FFFFFF"
      stroke="#111827"
      strokeWidth="3.2"
    />
    <rect x="13" y="40" width="6" height="3.5" rx="1.5" fill="#111827" />
    <rect x="33" y="40" width="6" height="3.5" rx="1.5" fill="#111827" />
    <circle cx="15" cy="52" r="4.5" fill="#111827" />
    <circle cx="37" cy="52" r="4.5" fill="#111827" />

    <circle
      cx="44"
      cy="28"
      r="11"
      fill="#FFFFFF"
      fillOpacity="0.9"
      stroke="#111827"
      strokeWidth="3.4"
    />
    <line
      x1="52"
      y1="36"
      x2="59"
      y2="43"
      stroke="#111827"
      strokeWidth="4.2"
      strokeLinecap="round"
    />
  </svg>
)

// ─── Nav SVG Icons ────────────────────────────────────────────────────────────
const NavIcon = ({ path }: { path: string }) => {
  switch (path) {
    case '/dashboard':
      return (
        <svg className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:scale-105" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M4 5a1 1 0 011-1h4a1 1 0 011 1v5a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zM14 12a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1v-7z" />
        </svg>
      )
    case '/learning-plan':
      return (
        <svg className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:scale-105" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      )
    case '/portfolio':
      return (
        <svg className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:scale-105" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      )
    case '/resume':
      return (
        <svg className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:scale-105" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      )
    case '/interview':
      return (
        <svg className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:scale-105" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      )
    case '/jobs':
    default:
      return (
        <svg className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:scale-105" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      )
  }
}

// ─── Nav item definition ─────────────────────────────────────────────────────
interface NavItem {
  label: string
  path: string
}

const mainNav: NavItem[] = [
  { label: 'Dashboard',        path: '/dashboard'     },
  { label: 'Learning Plan',    path: '/learning-plan' },
  { label: 'Build Portfolio',  path: '/portfolio'     },
  { label: 'Resume Architect', path: '/resume'        },
  { label: 'Interview Prep',   path: '/interview'     },
  { label: 'Job Board',        path: '/jobs'          },
]

// ─── Layout component ────────────────────────────────────────────────────────
const Layout = ({ children }: { children: ReactNode }) => {
  const navigate = useNavigate()
  const location = useLocation()
  const { logout } = useAuth()

  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 40)
    return () => clearTimeout(timer)
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F0FDFA] via-[#F5FEFC] to-[#E8FAF6]/80 flex text-gray-900 selection:bg-teal-200 selection:text-teal-900">
      {/* ── Fixed Sidebar ──────────────────────────────────────────────── */}
      <aside
        style={{
          transform: mounted ? 'translateX(0px)' : 'translateX(-16px)',
          opacity: mounted ? 1 : 0,
          transition: 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.55s ease-out',
        }}
        className="fixed top-0 left-0 h-screen w-52 bg-white/95 backdrop-blur-md border-r
                   border-teal-100/90 flex flex-col py-5 px-3 z-20 shadow-sm"
      >
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 mb-8 px-2 group"
        >
          <div className="w-9 h-9 rounded-xl bg-[#F0FDFA] border border-teal-100 flex items-center justify-center shadow-2xs transition-transform duration-300 group-hover:scale-105">
            <CareerDriveLogo className="w-7 h-7" />
          </div>
          <div className="leading-tight">
            <span className="font-bold text-gray-900 text-sm block tracking-tight">
              CareerDrive <span className="text-teal-600">AI</span>
            </span>
            <span className="text-[10px] font-medium text-teal-700/70">
              Career Companion
            </span>
          </div>
        </Link>

        {/* Main nav */}
        <p className="text-[10px] font-bold text-teal-700/70 uppercase
                      tracking-widest px-2.5 mb-2">
          Main Menu
        </p>
        <nav className="flex flex-col gap-1">
          {mainNav.map((item) => {
            const isActive = location.pathname === item.path

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`group relative flex items-center gap-2.5 px-3 py-2.5 rounded-xl
                            text-xs font-medium transition-all duration-300
                            ${isActive
                              ? 'bg-[#F0FDFA] text-teal-800 font-semibold border border-teal-200/80 shadow-2xs translate-x-0.5'
                              : 'text-gray-600 hover:text-teal-800 hover:bg-[#F0FDFA]/60 hover:translate-x-0.5 border border-transparent'
                            }`}
              >
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-600 shrink-0" />
                )}
                <span className={isActive ? 'text-teal-700' : 'text-gray-400 group-hover:text-teal-600 transition-colors'}>
                  <NavIcon path={item.path} />
                </span>
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>

        {/* Spacer — pushes tools section to the bottom */}
        <div className="flex-1" />

        {/* Tools section */}
        <p className="text-[10px] font-bold text-teal-700/70 uppercase
                      tracking-widest px-2.5 mb-2">
          Tools
        </p>
        <nav className="flex flex-col gap-1">
          <button
            onClick={() => navigate('/configure')}
            className="group flex items-center gap-2.5 px-3 py-2.5 rounded-xl
                       text-xs font-medium text-gray-600 hover:text-teal-800
                       hover:bg-[#F0FDFA]/70 w-full text-left transition-all duration-300 hover:translate-x-0.5 cursor-pointer"
          >
            <svg
              className="w-4 h-4 shrink-0 text-gray-400 group-hover:text-teal-600 group-hover:rotate-45 transition-all duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
              />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>Explore Roles</span>
          </button>

          <button
            onClick={handleLogout}
            className="group flex items-center gap-2.5 px-3 py-2.5 rounded-xl
                       text-xs font-medium text-gray-600 hover:text-red-600
                       hover:bg-red-50/80 w-full text-left transition-all duration-300 hover:translate-x-0.5 cursor-pointer"
          >
            <svg
              className="w-4 h-4 shrink-0 text-gray-400 group-hover:text-red-500 group-hover:translate-x-0.5 transition-all duration-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
            <span>Sign Out</span>
          </button>
        </nav>
      </aside>

      {/* ── Main content area — offset by sidebar width (w-52 = 208px) ── */}
      <main
        key={location.pathname}
        style={{
          opacity: mounted ? 1 : 0,
          transform: mounted ? 'translateY(0px)' : 'translateY(12px)',
          transition: 'opacity 0.6s ease-out 0.08s, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.08s',
        }}
        className="ml-52 flex-1 px-6 sm:px-8 py-8"
      >
        {children}
      </main>
    </div>
  )
}

export default Layout