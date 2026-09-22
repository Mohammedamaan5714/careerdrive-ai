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
api.interceptors.request.use((config) => {
  // Read the token from localStorage (where we store it after login)
  const token = localStorage.getItem('token')

  // If a token exists, add it to the Authorization header
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  // Always return the config — required by axios interceptor contract
  return config
})

// RESPONSE INTERCEPTOR — runs after every incoming response
// If the backend returns 401 (token expired or invalid),
// clear the token and redirect to login automatically
api.interceptors.response.use(
  // Success case — just return the response unchanged
  (response) => response,

  // Error case — check if it's a 401
  (error) => {
    if (error.response?.status === 401) {
      // Token is invalid or expired — clean up and redirect
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    // Re-throw the error so individual API calls can still handle it
    return Promise.reject(error)
  }
)

export default api