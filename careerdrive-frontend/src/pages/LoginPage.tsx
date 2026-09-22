import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../api/axios'

const LoginPage = () => {
  // useNavigate lets us redirect programmatically — like a redirect in Spring
  const navigate = useNavigate()

  // useAuth gives us the login function from AuthContext
  const { login } = useAuth()

  // Local state for the form fields
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  // Local state for error message and loading indicator
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // Called when the form is submitted
  const handleSubmit = async (e: React.FormEvent) => {
    // Prevent the browser's default form submission (page reload)
    e.preventDefault()

    // Clear any previous error and show loading state
    setError('')
    setLoading(true)

    try {
      // Call POST /api/auth/login with email and password
      // api is our axios instance — it prepends http://localhost:8080 automatically
      const response = await api.post('/api/auth/login', { email, password })

      // Backend returns { token: "eyJ..." }
      // Store the token in AuthContext and localStorage
      login(response.data.token)

      // Redirect to dashboard after successful login
      navigate('/dashboard')

    } catch (err: any) {
      // Show the error message from the backend, or a fallback message
      setError(err.response?.data?.detail || 'Invalid email or password')
    } finally {
      // Always stop the loading spinner, success or failure
      setLoading(false)
    }
  }

  return (
    // Full screen centered layout
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">

      {/* Card container */}
      <div className="bg-white rounded-2xl shadow-md p-8 w-full max-w-md">

        {/* Header */}
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Welcome Back</h1>
        <p className="text-gray-500 text-sm mb-6">
          Enter your credentials to access your career roadmap
        </p>

        {/* Error message — only shown when error state is not empty */}
        {error && (
          <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg mb-4">
            {error}
          </div>
        )}

        {/* Login form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Email field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)} // update state on every keystroke
              placeholder="you@example.com"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm
                         focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          {/* Password field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm
                         focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          {/* Submit button — shows loading text while request is in flight */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-black text-white py-2 rounded-lg text-sm font-medium
                       hover:bg-gray-800 disabled:opacity-50 transition-colors"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        {/* Link to register page */}
        <p className="text-center text-sm text-gray-500 mt-4">
          Don't have an account?{' '}
          <Link to="/register" className="text-black font-medium hover:underline">
            Sign up
          </Link>
        </p>

      </div>
    </div>
  )
}

export default LoginPage