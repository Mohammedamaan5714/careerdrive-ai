import { createContext, useContext, useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import api from '../api/axios' // Make sure path matches your setup

// Shape of the analysis result — matches backend ResumeAnalysisResponse
interface AnalysisResult {
  atsScore: number
  targetRole: string
  summary: string
  coreCapabilities: string[]
  criticalSkillGaps: string[]
  acquiredSkills: string[]
  skillsToDevelop: string[]
  
  analyzedAt: string
}

// Define the shape of our auth state
interface AuthContextType {
  token: string | null
  login: (token: string) => void
  logout: () => void
  isAuthenticated: boolean
  analysis: AnalysisResult | null
  userName: string | null  
  setAnalysis: (result: AnalysisResult) => void
  isLoading: boolean // Added loading state
}


const isTokenExpired = (token: string): boolean => {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]))
    return payload.exp * 1000 < Date.now()
  } catch {
    return true
  }
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Inside AuthContext.tsx

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const rawToken = localStorage.getItem('token')
  const initialToken = rawToken && !isTokenExpired(rawToken) ? rawToken : null

  if (rawToken && !initialToken) {
    localStorage.removeItem('token')
  }

  const [token, setToken] = useState<string | null>(initialToken)
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(true)

  useEffect(() => {
    const loadUserAnalysis = async () => {
      // If no token exists, we are done loading
      if (!token) {
        setIsLoading(false)
        return
      }

      // 1. Lock loading state while API call is in-flight
      setIsLoading(true)

      try {
        const response = await api.get<AnalysisResult>('/api/resumes/analysis')
        setAnalysis(response.data)
      } catch (err) {
        // If 404 or error, user has no saved analysis yet
        setAnalysis(null)
      } finally {
        // 2. ONLY unlock loading state after backend request completes
        setIsLoading(false)
      }
    }

    loadUserAnalysis()
  }, [token])

  

  // Inside AuthProvider, add state:
const [userName, setUserName] = useState<string | null>(null)

// Add a helper to fetch user name — reused in login() and on startup
const fetchUserName = async () => {
  try {
    const res = await api.get('/api/auth/users/me')
    setUserName(res.data.name)
  } catch {
    // Fail silently — name is cosmetic, not critical
  }
}

// useEffect: if app loads with a valid token already in localStorage,
// fetch the name immediately so it shows on the dashboard
useEffect(() => {
  if (initialToken) {
    fetchUserName()
  }
}, [])   // runs once on app mount

// Update login() to also fetch name after successful login:
const login = (newToken: string) => {
  localStorage.setItem('token', newToken)
  setIsLoading(true)  
  setToken(newToken)
  fetchUserName()   // ← add this line
}

// Update logout() to clear name:
const logout = () => {
  localStorage.removeItem('token')
  setToken(null)
  setAnalysis(null)
  setUserName(null)   // ← add this line
}



  const isAuthenticated = token !== null

  return (
    <AuthContext.Provider
      value={{
        userName,
        token,
        login,
        logout,
        isAuthenticated,
        analysis,
        setAnalysis,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return context
}