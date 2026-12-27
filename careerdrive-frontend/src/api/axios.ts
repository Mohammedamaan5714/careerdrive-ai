import axios from 'axios'


// Create a custom axios instance with our backend URL as the base
// Instead of writing 'http://localhost:8080/api/auth/login' every time,
// we just write '/api/auth/login' and axios prepends the base URL
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080',
})

// REQUEST INTERCEPTOR — runs before every outgoing request
// Same concept as JwtAuthenticationFilter on the backend,
// but on the frontend side: attach the token to every request automatically
// In your axios.ts request interceptor — small addition:
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')

  // Auth endpoints don't need a JWT — they issue one
  const isAuthEndpoint =
    config.url === '/api/auth/login' ||
    config.url === '/api/auth/register'

  if (token && !isAuthEndpoint) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

// RESPONSE INTERCEPTOR — runs after every incoming response
// If the backend returns 401 (token expired or invalid),
// clear the token and redirect to login automatically
api.interceptors.response.use(
  (response) => response,

  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')

      // Only redirect if we're NOT already on an auth page
      // Without this check: wrong password on /login → 401 → redirects to /login
      // → form resets → user is confused
      const path = window.location.pathname
      if (path !== '/login' && path !== '/register') {
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)

export default api