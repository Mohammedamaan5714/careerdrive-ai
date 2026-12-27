import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Layout from '../components/Layout'

const DashboardPage = () => {
  const navigate = useNavigate()
  // `logout` removed: the Sign Out button now lives in Layout's sidebar
  const { analysis, isAuthenticated, isLoading, userName } = useAuth()

  const [mounted, setMounted] = useState(false)
  const [barAnimated, setBarAnimated] = useState(false)
  const [ringAnimated, setRingAnimated] = useState(false)

  useEffect(() => {
    // Don't navigate while AuthContext is still fetching the initial analysis
    if (isLoading) return

    if (!isAuthenticated) {
      navigate('/login')
    } else if (!analysis) {
      navigate('/configure')
    }
  }, [analysis, isAuthenticated, isLoading, navigate])

  useEffect(() => {
    if (!analysis || isLoading) return

    const riseTimer = setTimeout(() => setMounted(true), 60)
    const barTimer = setTimeout(() => setBarAnimated(true), 350)
    const ringTimer = setTimeout(() => setRingAnimated(true), 450)

    return () => {
      clearTimeout(riseTimer)
      clearTimeout(barTimer)
      clearTimeout(ringTimer)
    }
  }, [analysis, isLoading])

  // Spinner while fetching backend data on page refresh
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#F0FDFA] via-[#E8FAF6] to-[#CCFBF1]/70 flex items-center justify-center">
        <div className="w-9 h-9 border-4 border-teal-600 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  // Prevent render while redirecting
  if (!analysis) return null

  // Skill mastery percentage for the progress bar
  const totalSkills = analysis.acquiredSkills.length + analysis.skillsToDevelop.length
  const masteryPercent = totalSkills > 0
    ? Math.round((analysis.acquiredSkills.length / totalSkills) * 100)
    : 0

  const getReadinessLabel = (score: number) => {
    if (score >= 80) return { label: 'Strong', color: 'text-emerald-600' }
    if (score >= 60) return { label: 'Competitive', color: 'text-teal-700' }
    if (score >= 40) return { label: 'Developing', color: 'text-amber-600' }
    return { label: 'Early Stage', color: 'text-red-500' }
  }

  const readiness = getReadinessLabel(analysis.atsScore)

  const radius = 40
  const circumference = 2 * Math.PI * radius
  const clampedScore = Math.max(0, Math.min(100, analysis.atsScore))
  const strokeDashoffset = ringAnimated
    ? circumference * (1 - clampedScore / 100)
    : circumference

  // The page returns ONLY its content. Layout owns the sidebar, padding and background.
  return (
    <Layout>
      <div className="relative">
        {/* Soft Ambient Aqua / Teal Glow */}
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-32 right-10 w-[440px] h-[440px] rounded-full bg-teal-200/35 blur-3xl" />
          <div className="absolute bottom-10 left-40 w-[380px] h-[380px] rounded-full bg-cyan-200/30 blur-3xl" />
        </div>

        {/* Page header — Re-analyze moved here from the old top navbar */}
        <div
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0px)' : 'translateY(16px)',
            transition: 'opacity 0.55s ease-out, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 bg-gradient-to-r from-[#F0FDFA] to-white border border-teal-100 rounded-2xl p-5 shadow-sm"
        >
          <div>
            <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 border border-teal-200/80 px-2.5 py-0.5 rounded-full mb-1.5">
              CareerDrive AI Overview
            </span>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
                         Welcome back, {userName?.trim() || 'there'}
            </h1>

            <p className="text-gray-500 text-sm mt-1">
              <span className="font-semibold text-teal-700">{analysis.targetRole}</span>{' '}
              Track • Here&apos;s your career readiness overview
            </p>
          </div>
          <button
            onClick={() => navigate('/configure')}
            className="border border-teal-200 bg-white rounded-xl px-4 py-2.5 text-sm
                       text-gray-700 hover:bg-teal-600 hover:text-white hover:border-teal-600
                       transition-all duration-300 font-semibold shadow-xs self-start sm:self-auto cursor-pointer"
          >
            Re-analyze
          </button>
        </div>

        {/* Stats row — 4 cards across the top */}
        <div
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0px)' : 'translateY(20px)',
            transition: 'opacity 0.65s ease-out 0.1s, transform 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.1s',
          }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6"
        >
          {/* Target Role */}
          <div className="bg-white rounded-2xl p-4 border border-teal-100/80 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
            <p className="text-xs text-teal-700/80 font-semibold uppercase tracking-wide mb-1">
              Target Role
            </p>
            <p className="font-bold text-gray-900 text-sm">{analysis.targetRole}</p>
          </div>

          {/* Skills Mastery */}
          <div className="bg-white rounded-2xl p-4 border border-teal-100/80 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
            <p className="text-xs text-teal-700/80 font-semibold uppercase tracking-wide mb-1">
              Skills Mastery
            </p>
            <p className="font-bold text-gray-900 text-sm">
              {analysis.acquiredSkills.length}
              <span className="text-gray-400 font-normal">
                /{totalSkills} Acquired
              </span>
            </p>
            <div className="mt-2.5 h-2 bg-teal-50 rounded-full overflow-hidden">
              <div
                className="h-full bg-teal-600 rounded-full"
                style={{
                  width: barAnimated ? `${masteryPercent}%` : '0%',
                  transition: 'width 1.4s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
            </div>
          </div>

          {/* Readiness */}
          <div className="bg-white rounded-2xl p-4 border border-teal-100/80 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
            <p className="text-xs text-teal-700/80 font-semibold uppercase tracking-wide mb-1">
              Readiness
            </p>
            <p className="font-bold text-gray-900 text-sm">
              {analysis.atsScore}%{' '}
              <span className={`font-semibold text-xs ${readiness.color}`}>
                {readiness.label}
              </span>
            </p>
            <p className="text-xs text-gray-400 mt-1">Based on industry match</p>
          </div>

          {/* ATS Score */}
          <div className="bg-white rounded-2xl p-4 border border-teal-100/80 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
            <p className="text-xs text-teal-700/80 font-semibold uppercase tracking-wide mb-1">
              ATS Score
            </p>
            <p className="font-bold text-gray-900 text-sm">{analysis.atsScore ?? '—'}/100</p>
            <p className="text-xs text-gray-400 mt-1">Resume scan result</p>
          </div>
        </div>

        {/* Three column cards */}
        <div
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0px)' : 'translateY(22px)',
            transition: 'opacity 0.7s ease-out 0.2s, transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.2s',
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6"
        >
          {/* Core Capabilities */}
          <div className="bg-white rounded-2xl p-5 border border-teal-100/80 shadow-sm hover:shadow-md transition-all duration-300">
            <h3 className="font-semibold text-gray-900 text-sm mb-3 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </span>
              Core Capabilities
            </h3>
            <ul className="space-y-2.5">
              {analysis.coreCapabilities.map((cap, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  <svg className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" fill="none"
                    stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2}
                      d="M5 13l4 4L19 7" />
                  </svg>
                  {cap}
                </li>
              ))}
            </ul>
          </div>

          {/* Critical Skill Gaps */}
          <div className="bg-white rounded-2xl p-5 border border-teal-100/80 shadow-sm hover:shadow-md transition-all duration-300">
            <h3 className="font-semibold text-gray-900 text-sm mb-3 flex items-center gap-2">
              <span className="w-6 h-6 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </span>
              Critical Skill Gaps
            </h3>
            <ul className="space-y-2.5">
              {analysis.criticalSkillGaps.map((gap, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                  <div className="w-2 h-2 rounded-full bg-amber-400 shrink-0 mt-1.5" />
                  {gap}
                </li>
              ))}
            </ul>
          </div>

          {/* Role Compatibility */}
          <div className="bg-gradient-to-b from-white to-[#F0FDFA]/60 rounded-2xl p-5 border border-teal-100/80 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col items-center justify-center">
            <h3 className="font-semibold text-gray-900 text-sm mb-4">
              Role Compatibility
            </h3>

            <div className="relative w-32 h-32">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50" cy="50" r={radius}
                  fill="none"
                  stroke="#CCFBF1"
                  strokeWidth="10"
                />
                <circle
                  cx="50" cy="50" r={radius}
                  fill="none"
                  stroke="#0D9488"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  style={{ transition: 'stroke-dashoffset 1.6s cubic-bezier(0.22, 1, 0.36, 1)' }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-gray-900">
                  {analysis.atsScore}%
                </span>
                <span className={`text-xs font-semibold ${readiness.color}`}>
                  {readiness.label}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Capabilities Matrix — skill tags */}
        <div
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0px)' : 'translateY(24px)',
            transition: 'opacity 0.75s ease-out 0.3s, transform 0.85s cubic-bezier(0.22, 1, 0.36, 1) 0.3s',
          }}
          className="bg-white rounded-2xl p-5 border border-teal-100/80 shadow-sm hover:shadow-md transition-all duration-300"
        >
          <h3 className="font-semibold text-gray-900 text-sm mb-1">
            Capabilities Matrix
          </h3>
          <p className="text-xs text-gray-400 mb-4">
            Keywords matched against standard industry roles
          </p>

          {/* Acquired Skills */}
          <div className="mb-4">
            <p className="text-xs font-semibold text-teal-700 uppercase tracking-wide mb-2">
              Acquired Skills ({analysis.acquiredSkills.length})
            </p>
            <div className="flex flex-wrap gap-2">
              {analysis.acquiredSkills.map((skill, i) => (
                <span
                  key={i}
                  className="flex items-center gap-1.5 bg-[#F0FDFA] border border-teal-200/80 rounded-xl
                             px-3 py-1.5 text-xs font-medium text-gray-800 hover:-translate-y-0.5 transition-transform duration-200"
                >
                  <svg className="w-3.5 h-3.5 text-teal-600" fill="none"
                    stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3}
                      d="M5 13l4 4L19 7" />
                  </svg>
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Skills to Develop */}
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
              Skills to Develop ({analysis.skillsToDevelop.length})
            </p>
            <div className="flex flex-wrap gap-2">
              {analysis.skillsToDevelop.map((skill, i) => (
                <span
                  key={i}
                  className="flex items-center gap-1.5 bg-gray-50 border border-gray-200 rounded-xl
                             px-3 py-1.5 text-xs text-gray-500 hover:border-teal-200 hover:text-gray-700 transition-colors duration-200"
                >
                  <div className="w-3 h-3 rounded-full border border-teal-400/70" />
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Summary card */}
        <div
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? 'translateY(0px)' : 'translateY(24px)',
            transition: 'opacity 0.8s ease-out 0.35s, transform 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.35s',
          }}
          className="bg-gradient-to-r from-white to-[#F0FDFA]/70 rounded-2xl p-5 border border-teal-100/80 shadow-sm mt-4"
        >
          <h3 className="font-semibold text-gray-900 text-sm mb-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-teal-600" />
            AI Summary
          </h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            {analysis.summary}
          </p>
        </div>
      </div>
    </Layout>
  )
}

export default DashboardPage