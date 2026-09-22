import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'

// App.tsx is the router — it maps URLs to page components
// Think of it like @RequestMapping in Spring Boot
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Root path redirects to login for now */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* Login page */}
        <Route path="/login" element={<LoginPage />} />

        {/* We'll add more routes as we build more pages */}
      </Routes>
    </BrowserRouter>
  )
}

export default App