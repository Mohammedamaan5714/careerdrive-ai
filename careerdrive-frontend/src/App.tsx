import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import type { ReactNode } from 'react'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ConfigurePage from './pages/ConfigurePage'
import LoadingPage from './pages/LoadingPage'
import DashboardPage from './pages/DashboardPage'
import LearningPlanPage from './pages/LearningPlanPage'
import HomePage from './pages/HomePage'
import UnderConstructionPage from './pages/UnderConstructionPage'


const PublicRoute = ({ children }: { children: ReactNode }) => {
  const { isAuthenticated, analysis, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-black border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (isAuthenticated) {
    return <Navigate to={analysis ? '/dashboard' : '/configure'} replace />
  }

  return <>{children}</>
}

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-black border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!isAuthenticated) return <Navigate to="/login" replace />
  return <>{children}</>
}

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <PublicRoute>
              <HomePage />
            </PublicRoute>
          }
        />
        <Route
          path="/login"
          element={
            <PublicRoute>
              <LoginPage />
            </PublicRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicRoute>
              <RegisterPage />
            </PublicRoute>
          }
        />
        <Route
          path="/configure"
          element={
            <ProtectedRoute>
              <ConfigurePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/loading"
          element={
            <ProtectedRoute>
              <LoadingPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/learning-plan"
          element={
            <ProtectedRoute>
              <LearningPlanPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/jobs"
          element={
            <ProtectedRoute>
              <UnderConstructionPage
                featureName="Job Board"
                description="We're building a smart Job Board tailored to your CareerPilot profile, skills, and Learning Plan so you can find and track the right roles faster."
                eta="Phase 2"
                highlights={[
                  "Role matches scored against your resume & skills",
                  "Application tracker from Saved to Offer",
                  "Quick links to tailor your resume for each job",
                ]}
              />
            </ProtectedRoute>
          }
        />



        <Route
          path="/portfolio"
          element={
            <ProtectedRoute>
              <UnderConstructionPage
                featureName="Build Portfolio"
                title="Oops!"
                subtitle="Under construction"
                description="We're building a guided project planner tailored to your CareerPilot target role, skill gaps, and stack so you can ship portfolio-ready work."
                eta="Phase 2"
                highlights={[
                  'Tiered project blueprints mapped to your target role',
                  'Milestones focused on closing skill gaps (like Docker & CI/CD)',
                  'Architecture checklists & demo deliverables',
                ]}
              />
            </ProtectedRoute>
          }
        />

        <Route
          path="/resume"
          element={
            <ProtectedRoute>
              <UnderConstructionPage
                featureName="Resume Architect"
                title="Oops!"
                subtitle="Under construction"
                description="A resume builder with live ATS keyword scoring against target job descriptions is actively being built."
                eta="Phase 2"
                highlights={[
                  'Job-description keyword extraction & ATS match score',
                  'Bullet-point impact suggestions aligned to your role',
                  'Clean exportable drafts for each application',
                ]}
              />
            </ProtectedRoute>
          }
        />

        <Route
          path="/interview"
          element={
            <ProtectedRoute>
              <UnderConstructionPage
                featureName="Interview Prep"
                title="Oops!"
                subtitle="Under construction"
                description="Custom mock interview sets, role-specific questions, and answer checklists are on the way."
                eta="Phase 3"
                highlights={[
                  'Custom technical, system design & behavioral sets',
                  'Prompts tuned to your CareerPilot profile & gaps',
                  'Structured checklists to rehearse stronger answers',
                ]}
              />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App