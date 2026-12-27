import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api/axios'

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

const RegisterPage = () => {
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [cardVisible, setCardVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setCardVisible(true), 60)
    return () => clearTimeout(timer)
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      await api.post('/api/auth/register', { name, email, password })
      navigate('/login')
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Registration failed. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#F0FDFA] via-[#E8FAF6] to-[#CCFBF1]/70 flex flex-col items-center justify-center px-4 py-10 overflow-hidden selection:bg-teal-200 selection:text-teal-900">
      {/* Ambient Aqua / Teal Glow Orbs */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute -top-36 -left-36 w-[500px] h-[500px] rounded-full bg-teal-200/45 blur-3xl" />
        <div className="absolute -bottom-36 -right-36 w-[480px] h-[480px] rounded-full bg-cyan-200/45 blur-3xl" />
      </div>

      {/* Top Back to Home Link */}
      <div className="w-full max-w-sm mb-4 flex items-center justify-between text-xs">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 font-medium text-teal-800 hover:text-teal-600 transition-colors"
        >
          <span>←</span> Back to Home
        </Link>
        <span className="text-teal-700/70 font-medium">CareerDrive AI</span>
      </div>

      {/* Animated Card — rises slightly on mount */}
      <div
        style={{
          opacity: cardVisible ? 1 : 0,
          transform: cardVisible ? 'translateY(0px)' : 'translateY(22px)',
          transition: 'opacity 0.65s ease-out, transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="bg-white/95 backdrop-blur-md rounded-3xl border border-teal-100 shadow-2xl shadow-teal-900/10 p-8 w-full max-w-sm"
      >
        {/* Brand Logo & Header */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-[#F0FDFA] border border-teal-100 flex items-center justify-center mb-3 shadow-sm">
            <CareerDriveLogo className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Create Account
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Start your AI-powered career journey today.
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name field */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
              Full Name
            </label>
            <div className="flex items-center border border-teal-100 focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-500/15 rounded-xl px-3 py-2.5 bg-[#F0FDFA]/60 transition-all">
              <svg className="w-4 h-4 text-teal-600/70 mr-2.5 shrink-0" fill="none"
                stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="User Name"
                required
                className="bg-transparent w-full text-sm text-gray-800
                           placeholder-gray-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Email field */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
              Email Address
            </label>
            <div className="flex items-center border border-teal-100 focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-500/15 rounded-xl px-3 py-2.5 bg-[#F0FDFA]/60 transition-all">
              <svg className="w-4 h-4 text-teal-600/70 mr-2.5 shrink-0" fill="none"
                stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7
                     a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="bg-transparent w-full text-sm text-gray-800
                           placeholder-gray-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Password field */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
              Password
            </label>
            <div className="flex items-center border border-teal-100 focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-500/15 rounded-xl px-3 py-2.5 bg-[#F0FDFA]/60 transition-all">
              <svg className="w-4 h-4 text-teal-600/70 mr-2.5 shrink-0" fill="none"
                stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6
                     a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                required
                className="bg-transparent w-full text-sm text-gray-800
                           placeholder-gray-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gray-900 text-white py-3 rounded-xl text-sm
                       font-semibold hover:bg-teal-700 disabled:opacity-50
                       transition-colors duration-300 shadow-md flex items-center justify-center gap-2 cursor-pointer"
          >
            {!loading && (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            )}
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <div className="flex items-center gap-3 my-5">
          <div className="flex-1 h-px bg-teal-100" />
          <span className="text-xs text-gray-400 uppercase tracking-wide">or</span>
          <div className="flex-1 h-px bg-teal-100" />
        </div>

        <p className="text-center text-sm text-gray-500">
          Already have an account?{' '}
          <Link to="/login" className="text-teal-700 font-semibold hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}

export default RegisterPage