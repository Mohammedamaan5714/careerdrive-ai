import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AuthProvider } from './context/AuthContext'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* AuthProvider makes auth state available to every component in the app */}
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
)