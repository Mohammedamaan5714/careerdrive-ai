import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'
import Layout from '../components/Layout'

// ─── Types — mirror the backend response DTOs exactly ─────────────────────────
interface TaskData {
  id: number
  title: string
  description: string
  durationHours: number
  completed: boolean
  completedAt: string | null
}

interface WeekData {
  id: number
  weekNumber: number
  title: string
  tasks: TaskData[]
  completedTasks: number
  totalTasks: number
}

interface PlanData {
  id: number
  targetRole: string
  generatedAt: string
  weeks: WeekData[]
  totalTasks: number
  completedTasks: number
  totalHours: number
  completedHours: number
  totalWeeks: number
  currentWeek: number
  estimatedCompletion: string   // "2026-12-12" format
}

// ─── Helper: format date "2026-12-12" → "Dec 12, 2026" ────────────────────────
const formatDate = (dateStr: string) => {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric'
  })
}

// ─── Helper: motivational message based on progress ───────────────────────────
const getMotivation = (pct: number) => {
  if (pct === 0)   return "Ready to start? Let's go! 🚀"
  if (pct < 25)    return "Great start! Keep the momentum going! 👍"
  if (pct < 50)    return "You're making solid progress! 💪"
  if (pct < 75)    return "Over halfway there — you've got this! ⚡"
  if (pct < 100)   return "Almost done! The finish line is in sight! 🎯"
  return "Plan complete! You crushed it! 🏆"
}

// ─── Week section component ───────────────────────────────────────────────────
const WeekSection = ({
  week,
  index,
  visible,
  onToggleTask,
  onDeleteTask,
  isToggling,
  isDeleting,
}: {
  week: WeekData
  index: number
  visible: boolean
  onToggleTask: (taskId: number) => void
  onDeleteTask: (taskId: number) => void
  isToggling: Set<number>
  isDeleting: Set<number>
}) => {
  const [expanded, setExpanded] = useState(true)
  const [barReady, setBarReady] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setBarReady(true), 250 + index * 120)
    return () => clearTimeout(timer)
  }, [index])

  const completionPct = week.totalTasks > 0
    ? Math.round((week.completedTasks / week.totalTasks) * 100)
    : 0

  const allDone = completionPct === 100
  const delayMs = 220 + index * 90

  return (
    <div
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0px)' : 'translateY(20px)',
        transition: `opacity 0.65s ease-out ${delayMs}ms, transform 0.75s cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, box-shadow 0.3s ease`,
      }}
      className="bg-white rounded-2xl border border-teal-100/90 shadow-sm hover:shadow-md mb-4 overflow-hidden"
    >
      {/* Week header row — click to collapse/expand */}
      <div
        className="flex items-center justify-between px-6 py-4 cursor-pointer
                   hover:bg-[#F0FDFA]/70 transition-colors duration-300"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-3">
          <span className="text-[11px] font-bold text-teal-700 bg-teal-50 border border-teal-200/80
                           px-2.5 py-0.5 rounded-full uppercase tracking-wider shrink-0">
            WEEK {week.weekNumber}
          </span>
          <span className="text-sm font-semibold text-gray-900">{week.title}</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2.5">
            <span className={`text-xs font-semibold ${
              allDone ? 'text-emerald-600' : 'text-teal-700/80'
            }`}>
              {completionPct}% DONE
            </span>
            <div className="w-24 h-2 bg-teal-50 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${
                  allDone ? 'bg-emerald-500' : 'bg-teal-600'
                }`}
                style={{
                  width: barReady ? `${completionPct}%` : '0%',
                  transition: 'width 1.2s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
            </div>
          </div>

          <svg
            className={`w-4 h-4 text-teal-700 transition-transform duration-300
                        ${expanded ? 'rotate-180' : ''}`}
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {/* Task list — only shown when expanded */}
      {expanded && (
        <div className="border-t border-teal-100/70">
          {week.tasks.map((task) => (
            <div
              key={task.id}
              className={`flex items-start gap-4 px-6 py-4 border-b border-teal-50
                          last:border-b-0 transition-all duration-300 hover:bg-[#F0FDFA]/50
                          ${task.completed ? 'bg-[#F0FDFA]/35' : 'bg-white'}`}
            >
              {/* Toggle button */}
              <button
                onClick={() => onToggleTask(task.id)}
                disabled={isToggling.has(task.id)}
                className="shrink-0 mt-0.5 transition-transform duration-200 hover:scale-110 cursor-pointer"
                title={task.completed ? 'Mark as not done' : 'Mark as done'}
              >
                {task.completed ? (
                  <svg className="w-5 h-5 text-emerald-500" fill="currentColor"
                    viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48
                             10-10S17.52 2 12 2zm-2 14.5l-4-4 1.41-1.41L10
                             13.67l6.59-6.59L18 8.5l-8 8z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5 text-teal-300 hover:text-teal-600
                                  transition-colors duration-200" fill="none"
                    stroke="currentColor" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" strokeWidth={2} />
                  </svg>
                )}
              </button>

              {/* Task content */}
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium transition-colors ${
                  task.completed
                    ? 'line-through text-gray-400'
                    : 'text-gray-900'
                }`}>
                  {task.title}
                </p>
                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                  {task.description}
                </p>

                <div className="flex items-center gap-4 mt-2.5">
                  <a
                    href={`https://www.youtube.com/results?search_query=${encodeURIComponent(task.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-[11px] text-teal-700
                               hover:text-teal-900 font-semibold transition-colors"
                  >
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    Watch Tutorial
                  </a>

                  {task.completed ? (
                    <span className="text-[11px] text-emerald-600 font-semibold flex
                                     items-center gap-1">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor"
                        viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round"
                          strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      Completed
                    </span>
                  ) : (
                    <button
                      onClick={() => onToggleTask(task.id)}
                      disabled={isToggling.has(task.id)}
                      className="text-[11px] text-gray-500 hover:text-teal-700
                                 font-medium disabled:opacity-50 transition-colors cursor-pointer"
                    >
                      {isToggling.has(task.id) ? '...' : 'Mark as Done'}
                    </button>
                  )}
                </div>
              </div>

              {/* Duration badge */}
              <span className="text-xs font-medium text-teal-800 bg-teal-50 border border-teal-100 px-2.5 py-1 rounded-lg shrink-0 mt-0.5">
                {task.durationHours}h
              </span>

              {/* Delete button */}
              <button
                onClick={() => onDeleteTask(task.id)}
                disabled={isDeleting.has(task.id)}
                className="shrink-0 mt-1 text-gray-300 hover:text-red-500 hover:scale-110
                           transition-all duration-200 disabled:opacity-50 cursor-pointer"
                title="Delete task"
              >
                {isDeleting.has(task.id) ? (
                  <div className="w-4 h-4 border border-red-400 border-t-transparent
                                  rounded-full animate-spin" />
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor"
                    viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0
                         01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0
                         00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                )}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ─── Main page ────────────────────────────────────────────────────────────────
const LearningPlanPage = () => {
  const navigate = useNavigate()

  const [plan,       setPlan]       = useState<PlanData | null>(null)
  const [loading,    setLoading]    = useState(true)
  const [generating, setGenerating] = useState(false)
  const [error,      setError]      = useState('')

  const [visible, setVisible] = useState(false)
  const [overallBarAnimated, setOverallBarAnimated] = useState(false)

  const [togglingTasks, setTogglingTasks] = useState<Set<number>>(new Set())
  const [deletingTasks, setDeletingTasks] = useState<Set<number>>(new Set())

  useEffect(() => {
    const fetchPlan = async () => {
      try {
        const res = await api.get('/api/learning-plan')
        setPlan(res.data)
      } catch (err: any) {
        if (err.response?.status === 404) {
          setPlan(null)
        } else {
          setError('Failed to load learning plan.')
        }
      } finally {
        setLoading(false)
      }
    }
    fetchPlan()
  }, [])

  useEffect(() => {
    if (loading || generating) {
      setVisible(false)
      setOverallBarAnimated(false)
      return
    }

    const showTimer = setTimeout(() => setVisible(true), 60)
    const barTimer = setTimeout(() => setOverallBarAnimated(true), 320)

    return () => {
      clearTimeout(showTimer)
      clearTimeout(barTimer)
    }
  }, [loading, generating, plan])

  const handleGenerate = async () => {
    setGenerating(true)
    setError('')
    try {
      const res = await api.post('/api/learning-plan/generate')
      setPlan(res.data)
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Generation failed. Please try again.')
    } finally {
      setGenerating(false)
    }
  }

  const handleToggleTask = async (taskId: number) => {
    setTogglingTasks(prev => new Set(prev).add(taskId))

    try {
      const res = await api.patch(`/api/learning-plan/tasks/${taskId}/complete`)
      const updatedTask: TaskData = res.data

      setPlan(prev => {
        if (!prev) return null
        return {
          ...prev,
          weeks: prev.weeks.map(week => ({
            ...week,
            tasks: week.tasks.map(t =>
              t.id === taskId ? updatedTask : t
            ),
            completedTasks: week.tasks.filter(t =>
              t.id === taskId
                ? updatedTask.completed
                : t.completed
            ).length
          })),
          completedTasks: prev.completedTasks + (updatedTask.completed ? 1 : -1)
        }
      })
    } catch (err: any) {
      console.log("Toggle Failed :", err)
      setError('Failed to update task.')
    } finally {
      setTogglingTasks(prev => {
        const next = new Set(prev)
        next.delete(taskId)
        return next
      })
    }
  }

  const handleDeleteTask = async (taskId: number) => {
    setDeletingTasks(prev => new Set(prev).add(taskId))

    try {
      await api.delete(`/api/learning-plan/tasks/${taskId}`)

      setPlan(prev => {
        if (!prev) return null
        return {
          ...prev,
          weeks: prev.weeks.map(week => ({
            ...week,
            tasks: week.tasks.filter(t => t.id !== taskId),
            totalTasks: week.tasks.filter(t => t.id !== taskId).length,
            completedTasks: week.tasks.filter(t => t.id !== taskId && t.completed).length,
          })),
          totalTasks: prev.totalTasks - 1,
        }
      })
    } catch (err: any) {
      setError('Failed to delete task.')
    } finally {
      setDeletingTasks(prev => {
        const next = new Set(prev)
        next.delete(taskId)
        return next
      })
    }
  }

  // ── Loading ────────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <div className="flex flex-col items-center gap-3 bg-white/90 border border-teal-100 rounded-2xl px-8 py-6 shadow-sm">
            <div className="w-8 h-8 border-4 border-teal-600 border-t-transparent
                            rounded-full animate-spin" />
            <p className="text-sm font-medium text-gray-600">Loading your learning plan...</p>
          </div>
        </div>
      </Layout>
    )
  }

  // ── Generating (AI in progress) ────────────────────────────────────────────
  if (generating) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <div className="flex flex-col items-center gap-4 max-w-sm text-center bg-white/95 border border-teal-100 rounded-3xl p-8 shadow-lg">
            <div className="w-11 h-11 border-4 border-teal-600 border-t-transparent
                            rounded-full animate-spin" />
            <div>
              <p className="text-base font-bold text-gray-900">
                Generating your roadmap...
              </p>
              <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                Our AI is analyzing your skill gaps and building a personalized
                6-week plan. This takes 30-120 seconds.
              </p>
            </div>
          </div>
        </div>
      </Layout>
    )
  }

  // ── No plan yet — empty state ──────────────────────────────────────────────
  if (!plan) {
    return (
      <Layout>
        <div className="relative">
          <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
            <div className="absolute -top-32 right-10 w-[440px] h-[440px] rounded-full bg-teal-200/35 blur-3xl" />
            <div className="absolute bottom-10 left-40 w-[380px] h-[380px] rounded-full bg-cyan-200/30 blur-3xl" />
          </div>

          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0px)' : 'translateY(16px)',
              transition: 'opacity 0.55s ease-out, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="mb-6 bg-gradient-to-r from-[#F0FDFA] to-white border border-teal-100 rounded-2xl p-5 shadow-sm"
          >
            <h1 className="text-xl font-bold text-gray-900">Learning Plan</h1>
            <p className="text-sm text-gray-500 mt-1">
              Generate a personalized roadmap based on your resume analysis
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl mb-5">
              {error}
            </div>
          )}

          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0px)' : 'translateY(24px)',
              transition: 'opacity 0.65s ease-out 0.1s, transform 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.1s',
            }}
            className="bg-white rounded-3xl border border-teal-100 shadow-xl shadow-teal-900/5
                       p-12 text-center max-w-lg mx-auto mt-10 hover:-translate-y-1 transition-transform duration-300"
          >
            <div className="w-16 h-16 rounded-2xl bg-[#F0FDFA] border border-teal-100 flex items-center justify-center text-3xl mx-auto mb-4 shadow-xs">
              📋
            </div>
            <h2 className="text-lg font-bold text-gray-900 mb-2">
              No learning plan yet
            </h2>
            <p className="text-sm text-gray-500 mb-6 leading-relaxed">
              Generate a personalized 6-week roadmap based on your resume analysis
              and skill gaps.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={handleGenerate}
                className="bg-gray-900 text-white px-6 py-3 rounded-xl text-sm
                           font-semibold hover:bg-teal-700 transition-colors duration-300 shadow-sm cursor-pointer"
              >
                Generate My Learning Plan
              </button>
              <button
                onClick={() => navigate('/dashboard')}
                className="border border-teal-200 text-gray-700 px-5 py-3 rounded-xl text-sm
                           font-semibold hover:bg-[#F0FDFA] transition-colors duration-300 cursor-pointer"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        </div>
      </Layout>
    )
  }

  // ── Plan exists — main render ──────────────────────────────────────────────
  const overallPct = plan.totalTasks > 0
    ? Math.round((plan.completedTasks / plan.totalTasks) * 100)
    : 0

  return (
    <Layout>
      <div className="relative">
        {/* Soft Ambient Aqua / Teal Glow */}
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-32 right-10 w-[440px] h-[440px] rounded-full bg-teal-200/35 blur-3xl" />
          <div className="absolute bottom-10 left-40 w-[380px] h-[380px] rounded-full bg-cyan-200/30 blur-3xl" />
        </div>

        {/* Page header */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0px)' : 'translateY(16px)',
            transition: 'opacity 0.55s ease-out, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 bg-gradient-to-r from-[#F0FDFA] to-white border border-teal-100 rounded-2xl p-5 shadow-sm"
        >
          <div>
            <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-teal-700 bg-teal-50 border border-teal-200/80 px-2.5 py-0.5 rounded-full mb-1.5">
              CareerDrive AI Roadmap
            </span>
            <h1 className="text-xl font-bold text-gray-900">Learning Plan</h1>
            <p className="text-sm text-gray-500 mt-0.5">
              Roadmap for{' '}
              <span className="text-teal-700 font-semibold">{plan.targetRole}</span>
            </p>
          </div>

          <button
            onClick={handleGenerate}
            disabled={generating}
            className="flex items-center gap-2 border border-teal-200 bg-white rounded-xl
                       px-4 py-2.5 text-sm text-gray-700 hover:bg-teal-600 hover:text-white hover:border-teal-600
                       transition-all duration-300 font-semibold disabled:opacity-50 self-start sm:self-auto cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581
                   m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Regenerate
          </button>
        </div>

        {/* Error banner — non-blocking */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-xl mb-5
                          flex items-center justify-between">
            {error}
            <button onClick={() => setError('')} className="text-red-400 hover:text-red-600 cursor-pointer">
              ✕
            </button>
          </div>
        )}

        {/* ── Course Progress card ─────────────────────────────────────────── */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0px)' : 'translateY(20px)',
            transition: 'opacity 0.65s ease-out 0.1s, transform 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.1s, box-shadow 0.3s ease',
          }}
          className="bg-white rounded-2xl border border-teal-100/90 shadow-sm hover:shadow-md p-6 mb-6"
        >
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-gray-900">
                Course Progress
              </h2>
              <p className="text-sm text-gray-500 mt-0.5">
                {getMotivation(overallPct)}
              </p>
            </div>
            <span className="text-4xl font-black text-teal-700">{overallPct}%</span>
          </div>

          {/* Overall progress bar */}
          <div className="h-2.5 bg-teal-50 rounded-full overflow-hidden mb-6">
            <div
              className="h-full bg-teal-600 rounded-full"
              style={{
                width: overallBarAnimated ? `${overallPct}%` : '0%',
                transition: 'width 1.4s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            />
          </div>

          {/* 4-stat row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-0 sm:divide-x divide-teal-100">
            <div className="sm:pr-4">
              <p className="text-[11px] text-teal-700/75 font-semibold uppercase tracking-widest mb-1">
                Tasks
              </p>
              <p className="text-lg font-bold text-gray-900">
                {plan.completedTasks}
                <span className="text-sm font-normal text-gray-400">
                  {' '}/ {plan.totalTasks}
                </span>
              </p>
            </div>

            <div className="sm:px-4">
              <p className="text-[11px] text-teal-700/75 font-semibold uppercase tracking-widest mb-1">
                Hours
              </p>
              <p className="text-lg font-bold text-gray-900">
                {plan.completedHours}
                <span className="text-sm font-normal text-gray-400 ml-0.5">h</span>
                <span className="text-sm font-normal text-gray-400">
                  {' '}/ {plan.totalHours}h
                </span>
              </p>
            </div>

            <div className="sm:px-4">
              <p className="text-[11px] text-teal-700/75 font-semibold uppercase tracking-widest mb-1">
                Est. Completion
              </p>
              <p className="text-lg font-bold text-gray-900">
                {formatDate(plan.estimatedCompletion)}
              </p>
            </div>

            <div className="sm:pl-4">
              <p className="text-[11px] text-teal-700/75 font-semibold uppercase tracking-widest mb-1">
                Current Week
              </p>
              <p className="text-lg font-bold text-gray-900">
                {plan.currentWeek}
                <span className="text-sm font-normal text-gray-400">
                  {' '}/ {plan.totalWeeks}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* ── Week sections ────────────────────────────────────────────────── */}
        {plan.weeks.map((week, idx) => (
          <WeekSection
            key={week.id}
            week={week}
            index={idx}
            visible={visible}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
            isToggling={togglingTasks}
            isDeleting={deletingTasks}
          />
        ))}

        <div className="h-8" />
      </div>
    </Layout>
  )
}

export default LearningPlanPage