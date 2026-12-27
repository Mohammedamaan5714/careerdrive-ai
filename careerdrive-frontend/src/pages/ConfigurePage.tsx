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

const ConfigurePage = () => {
  const navigate = useNavigate()

  // Profile form state
  const [experienceLevel, setExperienceLevel] = useState('')
  const [graduationYear, setGraduationYear] = useState('')
  const [targetRole, setTargetRole] = useState('')
  const [targetCompanies, setTargetCompanies] = useState('')

  // Resume file state — File type is the browser's built-in file object
  const [resumeFile, setResumeFile] = useState<File | null>(null)

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [cardVisible, setCardVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setCardVisible(true), 60)
    return () => clearTimeout(timer)
  }, [])

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault()
    setError('')

    if (!resumeFile) {
      setError('Please upload your resume before continuing.')
      return
    }

    setLoading(true)

    try {
      // Step 1 — Save profile
      const companiesArray = targetCompanies
        .split(',')
        .map((c) => c.trim())
        .filter((c) => c.length > 0)

      await api.post('/api/profile', {
        experienceLevel,
        graduationYear: parseInt(graduationYear),
        targetRole,
        targetCompanies: companiesArray,
      })

      // Step 2 — Upload resume
      const formData = new FormData()
      formData.append('file', resumeFile)
      await api.post('/api/resumes/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })

      // Step 3 — Navigate to loading page which will trigger analysis
      navigate('/loading')
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Something went wrong. Please try again.')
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

      {/* Top Navigation Bar */}
      <div className="w-full max-w-lg mb-4 flex items-center justify-between text-xs">
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-1.5 font-medium text-teal-800 hover:text-teal-600 transition-colors"
        >
          <span>←</span> Back to Dashboard
        </Link>
        <span className="text-teal-700/70 font-medium">CareerDrive AI</span>
      </div>

      {/* Rising Card Container */}
      <div
        style={{
          opacity: cardVisible ? 1 : 0,
          transform: cardVisible ? 'translateY(0px)' : 'translateY(22px)',
          transition: 'opacity 0.65s ease-out, transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="bg-white/95 backdrop-blur-md rounded-3xl border border-teal-100 shadow-2xl shadow-teal-900/10 p-7 sm:p-8 w-full max-w-lg"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-[#F0FDFA] border border-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-sm">
            <CareerDriveLogo className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
            Configure Your Pilot
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            We&apos;ll analyze your profile to build a custom career roadmap.
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Two column grid for profile + career goal */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Experience Level */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                Experience Level
              </label>
              <select
                value={experienceLevel}
                onChange={(e) => setExperienceLevel(e.target.value)}
                required
                className="w-full border border-teal-100 rounded-xl px-3 py-2.5 text-sm
                           text-gray-800 bg-[#F0FDFA]/60 focus:outline-none focus:border-teal-500
                           focus:ring-2 focus:ring-teal-500/15 transition-all"
              >
                <option value="">Select Level...</option>
                <option value="FRESHER">Fresher</option>
                <option value="JUNIOR">Junior (0-2 years)</option>
                <option value="MID">Mid (2-5 years)</option>
                <option value="SENIOR">Senior (5+ years)</option>
              </select>
            </div>

            {/* Graduation Year */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                Graduation Year
              </label>
              <input
                type="number"
                value={graduationYear}
                onChange={(e) => setGraduationYear(e.target.value)}
                placeholder="2025"
                required
                min="2000"
                max="2030"
                className="w-full border border-teal-100 rounded-xl px-3 py-2.5 text-sm
                           text-gray-800 bg-[#F0FDFA]/60 placeholder-gray-400 focus:outline-none
                           focus:border-teal-500 focus:ring-2 focus:ring-teal-500/15 transition-all"
              />
            </div>

            {/* Target Role */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                Target Role
              </label>
              <input
                type="text"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                placeholder="e.g. Java Backend Engineer"
                required
                className="w-full border border-teal-100 rounded-xl px-3 py-2.5 text-sm
                           text-gray-800 bg-[#F0FDFA]/60 placeholder-gray-400 focus:outline-none
                           focus:border-teal-500 focus:ring-2 focus:ring-teal-500/15 transition-all"
              />
            </div>

            {/* Target Companies */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                Target Companies
              </label>
              <input
                type="text"
                value={targetCompanies}
                onChange={(e) => setTargetCompanies(e.target.value)}
                placeholder="Google, Microsoft, Amazon"
                className="w-full border border-teal-100 rounded-xl px-3 py-2.5 text-sm
                           text-gray-800 bg-[#F0FDFA]/60 placeholder-gray-400 focus:outline-none
                           focus:border-teal-500 focus:ring-2 focus:ring-teal-500/15 transition-all"
              />
              <p className="text-xs text-gray-400 mt-1">Separate with commas</p>
            </div>
          </div>

          {/* Resume Upload */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
              Resume (PDF or DOCX)
            </label>

            <label
              htmlFor="resume-upload"
              className="flex flex-col items-center justify-center border-2
                         border-dashed border-teal-200 rounded-2xl p-6 cursor-pointer
                         bg-[#F0FDFA]/40 hover:border-teal-500 hover:bg-[#F0FDFA] transition-all duration-300"
            >
              {resumeFile ? (
                <div className="text-center">
                  <svg className="w-8 h-8 text-teal-600 mx-auto mb-2" fill="none"
                    stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-sm font-semibold text-gray-800">{resumeFile.name}</p>
                  <p className="text-xs text-teal-700 mt-1">Click to change file</p>
                </div>
              ) : (
                <div className="text-center">
                  <svg className="w-8 h-8 text-teal-600/80 mx-auto mb-2" fill="none"
                    stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15
                         13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  <p className="text-sm font-semibold text-gray-700">Upload Resume</p>
                  <p className="text-xs text-gray-400 mt-1">PDF or DOCX accepted</p>
                </div>
              )}

              <input
                id="resume-upload"
                type="file"
                accept=".pdf,.docx"
                onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                className="hidden"
              />
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gray-900 text-white py-3 rounded-xl text-sm
                       font-semibold hover:bg-teal-700 disabled:opacity-50
                       transition-colors duration-300 shadow-md cursor-pointer"
          >
            {loading ? 'Setting up your pilot...' : 'Complete Setup to Launch'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default ConfigurePage