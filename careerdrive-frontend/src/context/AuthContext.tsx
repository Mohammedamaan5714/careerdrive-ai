import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'

// Define the shape of our auth state
// This tells TypeScript exactly what AuthContext will contain
interface AuthContextType {
  token: string | null           // the JWT token, or null if not logged in
  login: (token: string) => void // function to call after successful login
  logout: () => void             // function to call when user logs out
  isAuthenticated: boolean       // convenient boolean — true if token exists
}

// Create the context with undefined as default
// undefined means "no provider found" — we'll catch that below
const AuthContext = createContext<AuthContextType | undefined>(undefined)

// AuthProvider wraps your entire app and makes auth state available everywhere
// children = whatever components are nested inside it (your whole app)
export const AuthProvider = ({ children }: { children: ReactNode }) => {

  // Initialize token from localStorage
  // This means if the user refreshes the page, they stay logged in
  const [token, setToken] = useState<string | null>(
    localStorage.getItem('token')
  )

  // Called after a successful login API call
  // Stores token in both state (for React re-renders) and localStorage (persistence)
  const login = (newToken: string) => {
    localStorage.setItem('token', newToken)
    setToken(newToken)
  }

  // Called when user clicks logout
  // Removes token from both state and localStorage
  const logout = () => {
    localStorage.removeItem('token')
    setToken(null)
  }

  // isAuthenticated is true when a token exists
  const isAuthenticated = token !== null

  return (
    // Provide the auth state and functions to all children
    <AuthContext.Provider value={{ token, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  )
}

// Custom hook — makes consuming the context cleaner
// Instead of: const ctx = useContext(AuthContext)
// You write:   const { login, logout } = useAuth()
export const useAuth = () => {
  const context = useContext(AuthContext)

  // Safety check — if useAuth is called outside AuthProvider, throw a clear error
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }

  return context
}