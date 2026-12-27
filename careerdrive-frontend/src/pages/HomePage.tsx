import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import footerImage from '../images/footerimage.webp'


const CareerDriveLogo = ({ className = 'w-8 h-8' }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="CareerDrive AI Logo"
  >
    {/* Resume page card behind the car */}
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

    {/* Minimal geometric car body */}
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
    {/* Headlights */}
    <rect x="13" y="40" width="6" height="3.5" rx="1.5" fill="#111827" />
    <rect x="33" y="40" width="6" height="3.5" rx="1.5" fill="#111827" />
    {/* Wheels */}
    <circle cx="15" cy="52" r="4.5" fill="#111827" />
    <circle cx="37" cy="52" r="4.5" fill="#111827" />

    {/* Magnifying glass lens */}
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

const FEATURES = [
  {
    id: '01',
    title: 'AI Resume Analyzer',
    subtitle: 'Understand what your resume is really saying.',
    description:
      'Upload your resume and get an AI-powered analysis of your skills, experience, projects, and qualifications.',
    points: [
      'Identify your existing technical skills.',
      'Evaluate your resume against your target role.',
      'Discover missing or underrepresented skills.',
      'Get practical suggestions to improve your resume.',
    ],
  },
  {
    id: '02',
    title: 'Personalized Career Roadmap',
    subtitle: 'Turn your skill gaps into a clear learning plan.',
    description:
      'Get a structured roadmap based on your current abilities and career goals.',
    points: [
      'Personalized learning milestones.',
      'Prioritized topics and technologies.',
      'Curated learning resources.',
      'Practical exercises and project suggestions.',
      'Track your progress as you learn.',
    ],
  },
  {
    id: '03',
    title: 'Skill Gap Analysis',
    subtitle: 'Know what you already have and what you need next.',
    description:
      'Compare your current skills with the requirements of your target role.',
    points: [
      'Identify matching skills.',
      'Discover missing skills.',
      'Understand which skills need improvement.',
      'Prioritize learning based on career relevance.',
    ],
  },
  {
    id: '04',
    title: 'Resume Improvement',
    subtitle: 'Make your resume stronger, clearer, and more relevant.',
    description:
      'Get actionable AI suggestions to improve how you present your experience and technical abilities.',
    points: [
      'Improve project descriptions.',
      'Highlight relevant skills.',
      'Strengthen experience bullet points.',
      'Improve keyword alignment with your target role.',
    ],
  },
  {
    id: '05',
    title: 'Career Progress Tracking',
    subtitle: "See how far you've come.",
    description:
      'Keep track of your learning journey and stay focused on your career goals.',
    points: [
      'Monitor roadmap completion.',
      'Track completed skills.',
      'View learning milestones.',
      'Identify your next recommended action.',
    ],
  },
]

const STEPS = [
  {
    num: '01',
    title: 'Upload Your Resume',
    desc: "Upload your existing resume and select the job role you're targeting. CareerDrive AI analyzes your profile to understand your qualifications, experience, projects, and skills.",
  },
  {
    num: '02',
    title: 'Discover Your Skill Gaps',
    desc: 'See which skills match your target role and which ones need attention. Understand your strengths and areas where you can improve.',
  },
  {
    num: '03',
    title: 'Follow Your Career Roadmap',
    desc: 'Get a personalized learning roadmap with topics, resources, practical exercises, and project recommendations.',
  },
  {
    num: '04',
    title: 'Track Your Progress',
    desc: 'Complete learning milestones, update your skills, and monitor your progress as you work towards your career goal.',
  },
]

const FAQS = [
  {
    q: 'What is CareerDrive AI?',
    a: 'CareerDrive AI is an AI-powered career development platform that analyzes resumes, identifies skill gaps, and generates personalized career roadmaps to help users prepare for their target roles.',
  },
  {
    q: 'How does the AI resume analyzer work?',
    a: 'Upload your resume and select your desired job role. Our AI analyzes your profile, extracts relevant skills and experience, and identifies areas that can be improved.',
  },
  {
    q: 'What is a career roadmap?',
    a: 'A career roadmap is a structured learning plan based on your current skills and target job requirements. It helps you understand what to learn, in what order, and how to practice.',
  },
  {
    q: 'Can I choose my own target job role?',
    a: 'Yes. You can specify your desired role, such as Java Backend Developer, Software Engineer, Frontend Developer, or other supported career paths.',
  },
  {
    q: 'Is CareerDrive AI suitable for fresh graduates?',
    a: 'Absolutely. CareerDrive AI can help students, fresh graduates, and early-career professionals understand industry expectations and prepare for their desired roles.',
  },
  {
    q: 'Can I track my learning progress?',
    a: 'Yes. Your dashboard helps you monitor completed roadmap milestones, skill development, and your overall learning progress.',
  },
  {
    q: 'Is my resume information secure?',
    a: "Your resume and profile information are handled according to the platform's data-handling and privacy practices. You can read our Privacy Policy for more information.",
  },
]

const HomePage = () => {
  const navigate = useNavigate()
  const { isAuthenticated, analysis } = useAuth()

  const featuresRef = useRef<HTMLElement | null>(null)
  const [activeFeature, setActiveFeature] = useState(0)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [ringAnimated, setRingAnimated] = useState(false)
  const [barAnimated, setBarAnimated] = useState(false)
  const [featuresHighlighted, setFeaturesHighlighted] = useState(false)

  useEffect(() => {
    const ringTimer = setTimeout(() => setRingAnimated(true), 450)
    const barTimer = setTimeout(() => setBarAnimated(true), 700)
    return () => {
      clearTimeout(ringTimer)
      clearTimeout(barTimer)
    }
  }, [])

  const handlePrimaryCta = () => {
    if (!isAuthenticated) {
      navigate('/login')
    } else if (analysis) {
      navigate('/dashboard')
    } else {
      navigate('/configure')
    }
  }

  const handleExploreFeatures = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    featuresRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setFeaturesHighlighted(true)
    setTimeout(() => setFeaturesHighlighted(false), 1400)
  }

  const readinessScore = 76
  const radius = 40
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = ringAnimated
    ? circumference * (1 - readinessScore / 100)
    : circumference

  return (
    <div className="min-h-screen bg-[#F0FDFA] text-gray-900 font-sans selection:bg-teal-200 selection:text-teal-900">
      {/* Subtle Ambient Aqua Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-teal-200/45 blur-3xl transition-all duration-1000" />
        <div className="absolute top-20 -right-40 w-[460px] h-[460px] rounded-full bg-cyan-200/40 blur-3xl transition-all duration-1000" />
      </div>

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#F0FDFA]/85 border-b border-teal-100 transition-all duration-500">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <CareerDriveLogo className="w-9 h-9 transition-transform duration-500 group-hover:scale-105" />
            <span className="font-bold text-lg tracking-tight text-gray-900">
              CareerDrive <span className="text-teal-600">AI</span>
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            <a href="#home" className="hover:text-teal-700 transition-colors duration-300">
              Home
            </a>
            <a
              href="#features"
              onClick={handleExploreFeatures}
              className="hover:text-teal-700 transition-colors duration-300"
            >
              Features
            </a>
            <a href="#how-it-works" className="hover:text-teal-700 transition-colors duration-300">
              How It Works
            </a>
            <a href="#faq" className="hover:text-teal-700 transition-colors duration-300">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <button
                onClick={() => navigate(analysis ? '/dashboard' : '/configure')}
                className="px-4 py-2 rounded-xl bg-gray-900 text-white text-sm font-semibold hover:bg-teal-700 transition-colors duration-300 cursor-pointer"
              >
                Go to Dashboard
              </button>
            ) : (
              <>
                <button
                  onClick={() => navigate('/login')}
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors duration-300 cursor-pointer"
                >
                  Sign In
                </button>
                <button
                  onClick={() => navigate('register')}
                  className="px-4 py-2 rounded-xl bg-gray-900 text-white text-sm font-semibold hover:bg-teal-700 transition-colors duration-300 shadow-sm cursor-pointer"
                >
                  Register
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section id="home" className="max-w-7xl mx-auto px-6 pt-16 pb-20 lg:pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-teal-200 text-teal-800 text-xs font-semibold tracking-wide uppercase shadow-sm">
              <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
              Your Personal AI Career Companion
            </div>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900 leading-[1.12]">
              Know where you stand.{' '}
              <span className="text-teal-600">Build the skills</span> to get ahead.
            </h1>

            <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-xl">
              Stop guessing what you need to learn next. Analyze your resume, identify
              skill gaps, and get a personalized roadmap to move closer to your target job.
            </p>

            <p className="text-sm text-gray-500">
              Upload your resume, choose your career goal, and let CareerDrive AI help
              you plan your next move.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={handlePrimaryCta}
                className="px-6 py-3.5 rounded-2xl bg-gray-900 text-white text-sm font-semibold hover:bg-teal-700 transition-all duration-500 shadow-md hover:shadow-lg cursor-pointer"
              >
                Analyze My Resume
              </button>
              <a
                href="#features"
                onClick={handleExploreFeatures}
                className="px-6 py-3.5 rounded-2xl bg-white border border-teal-200 text-gray-800 text-sm font-semibold hover:bg-teal-50 hover:border-teal-300 transition-all duration-300"
              >
                Explore Features
              </a>
            </div>

            <p className="text-xs font-medium text-teal-800/80 pt-2">
              Resume Analysis · Skill Gap Detection · Personalized Career Roadmaps
            </p>
          </div>

          {/* Right Floating Dashboard Preview */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-3xl border border-teal-100 shadow-2xl shadow-teal-900/10 p-6 sm:p-7 transition-all duration-700 ease-out hover:-translate-y-1.5">
              <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-5">
                <div>
                  <p className="text-xs uppercase tracking-wider text-teal-600 font-semibold">
                    Career Overview
                  </p>
                  <h2 className="text-lg font-bold text-gray-900 mt-0.5">
                    Target Role: Java Backend Developer
                  </h2>
                </div>
                <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-700 text-xs font-semibold border border-teal-100">
                  Analysis Completed
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center mb-6">
                {/* Circular Readiness Ring */}
                <div className="sm:col-span-5 flex flex-col items-center justify-center bg-gray-50 rounded-2xl p-4">
                  <div className="relative w-28 h-28">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r={radius}
                        fill="none"
                        stroke="#E5E7EB"
                        strokeWidth="10"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r={radius}
                        fill="none"
                        stroke="#0D9488"
                        strokeWidth="10"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        style={{ transition: 'stroke-dashoffset 1.8s cubic-bezier(0.22, 1, 0.36, 1)' }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-2xl font-bold text-gray-900">76%</span>
                      <span className="text-[11px] font-semibold text-teal-600">
                        Readiness
                      </span>
                    </div>
                  </div>
                </div>

                {/* Key Metrics */}
                <div className="sm:col-span-7 grid grid-cols-2 gap-3">
                  <div className="bg-gray-50 rounded-2xl p-3.5">
                    <p className="text-[11px] text-gray-400 uppercase font-semibold">
                      Skills Identified
                    </p>
                    <p className="text-xl font-bold text-gray-900 mt-1">12</p>
                  </div>
                  <div className="bg-gray-50 rounded-2xl p-3.5">
                    <p className="text-[11px] text-gray-400 uppercase font-semibold">
                      Skills to Improve
                    </p>
                    <p className="text-xl font-bold text-gray-900 mt-1">4</p>
                  </div>
                  <div className="col-span-2 bg-gray-50 rounded-2xl p-3.5">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-semibold text-gray-600">
                        Roadmap Progress
                      </span>
                      <span className="font-bold text-teal-700">35%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-teal-600 rounded-full"
                        style={{
                          width: barAnimated ? '35%' : '0%',
                          transition: 'width 1.6s cubic-bezier(0.22, 1, 0.36, 1)',
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Skill Profile */}
              <div className="mb-5">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2.5">
                  Your Skill Profile
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { name: 'Java', level: 'Strong', style: 'bg-green-50 text-green-700 border-green-200' },
                    { name: 'Spring Boot', level: 'Good', style: 'bg-teal-50 text-teal-700 border-teal-200' },
                    { name: 'REST APIs', level: 'Good', style: 'bg-teal-50 text-teal-700 border-teal-200' },
                    { name: 'PostgreSQL', level: 'Intermediate', style: 'bg-blue-50 text-blue-700 border-blue-200' },
                    { name: 'Docker', level: 'Needs Improvement', style: 'bg-amber-50 text-amber-700 border-amber-200' },
                    { name: 'AWS', level: 'Missing', style: 'bg-red-50 text-red-700 border-red-200' },
                  ].map((skill) => (
                    <span
                      key={skill.name}
                      className={`text-xs px-3 py-1.5 rounded-xl border font-medium transition-transform duration-300 hover:-translate-y-0.5 ${skill.style}`}
                    >
                      {skill.name} — {skill.level}
                    </span>
                  ))}
                </div>
              </div>

              {/* Next Recommended Step */}
              <div className="bg-teal-50 border border-teal-100 rounded-2xl p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700 mb-1">
                  Next Recommended Step
                </p>
                <p className="text-sm text-gray-800 font-medium">
                  Learn Docker fundamentals and build a containerized Spring Boot
                  application.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section
        id="features"
        ref={featuresRef}
        className={`scroll-mt-16 bg-white py-20 border-y border-teal-100 transition-colors duration-700 ${featuresHighlighted ? 'bg-teal-50/50' : 'bg-white'
          }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-600 mb-2">
              Built for Your Next Career Move
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Everything you need to move forward.
            </h2>
            <p className="text-gray-600 mt-3 leading-relaxed">
              From understanding your current profile to developing the skills employers
              expect, CareerDrive AI brings your career preparation into one place.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Tab List */}
            <div className="lg:col-span-5 space-y-2.5">
              {FEATURES.map((feat, idx) => {
                const isActive = idx === activeFeature
                return (
                  <button
                    key={feat.id}
                    onClick={() => setActiveFeature(idx)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 cursor-pointer ${isActive
                        ? 'bg-[#F0FDFA] border-teal-300 shadow-sm translate-x-1'
                        : 'bg-white border-gray-100 hover:border-teal-200 hover:bg-gray-50'
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`text-xs font-bold px-2.5 py-1 rounded-lg transition-colors duration-300 ${isActive
                            ? 'bg-teal-600 text-white'
                            : 'bg-gray-100 text-gray-500'
                          }`}
                      >
                        {feat.id}
                      </span>
                      <span className="font-semibold text-gray-900 text-sm sm:text-base">
                        {feat.title}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Active Feature Detail Card */}
            <div
              key={FEATURES[activeFeature].id}
              className="lg:col-span-7 bg-[#F0FDFA] border border-teal-200 rounded-3xl p-8 shadow-sm transition-all duration-500"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                Feature {FEATURES[activeFeature].id}
              </span>
              <h3 className="text-2xl font-bold text-gray-900 mt-2">
                {FEATURES[activeFeature].title}
              </h3>
              <p className="text-teal-700 font-medium mt-1">
                {FEATURES[activeFeature].subtitle}
              </p>
              <p className="text-gray-600 mt-4 leading-relaxed">
                {FEATURES[activeFeature].description}
              </p>

              <ul className="mt-6 space-y-3">
                {FEATURES[activeFeature].points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-800">
                    <span className="w-5 h-5 rounded-full bg-teal-600 text-white flex items-center justify-center shrink-0 mt-0.5 text-xs">
                      ✓
                    </span>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="scroll-mt-16 max-w-7xl mx-auto px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-bold uppercase tracking-wider text-teal-600 mb-2">
            A Simple Process. A Clearer Direction.
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            From resume upload to career growth.
          </h2>
          <p className="text-gray-600 mt-3">
            You don&apos;t need to figure everything out at once. Start with your current
            profile and take the next step with a personalized plan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((step) => (
            <div
              key={step.num}
              className="bg-white rounded-3xl p-6 border border-teal-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-500"
            >
              <span className="inline-block text-xs font-bold text-teal-700 bg-teal-50 border border-teal-200 px-3 py-1 rounded-full mb-4">
                STEP {step.num}
              </span>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CAREERDRIVE AI */}
      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-400 mb-2">
              Why CareerDrive AI?
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold">
              Less confusion. More direction.
            </h2>
            <p className="text-gray-400 mt-3">
              Career preparation becomes easier when you understand where you stand and
              what to do next.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Personalized Guidance',
                desc: 'Recommendations based on your resume and career goals.',
              },
              {
                title: 'Practical Learning',
                desc: 'Focus on skills you can apply through real projects.',
              },
              {
                title: 'Clear Priorities',
                desc: 'Know which skills deserve your attention first.',
              },
              {
                title: 'Visible Progress',
                desc: 'Track your development instead of learning without direction.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors duration-300"
              >
                <h3 className="font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-gray-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="scroll-mt-16 max-w-4xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-teal-600 mb-2">
            FAQ
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx
            return (
              <div
                key={faq.q}
                className="bg-white border border-teal-100 rounded-2xl overflow-hidden shadow-sm transition-all duration-300"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-semibold text-gray-900 text-sm sm:text-base">
                    {faq.q}
                  </span>
                  <span
                    className={`text-teal-600 text-xl font-bold transition-transform duration-300 ${isOpen ? 'rotate-45' : ''
                      }`}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-50 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="bg-teal-600 rounded-3xl p-10 sm:p-14 text-center text-white shadow-xl">
          <h2 className="text-3xl sm:text-4xl font-bold">
            Your next opportunity starts with preparation.
          </h2>
          <p className="text-teal-50 mt-4 max-w-2xl mx-auto text-base sm:text-lg">
            Understand your strengths, identify what you&apos;re missing, and build a
            career plan that moves you forward.
          </p>
          <p className="font-semibold text-white mt-2">
            Don&apos;t just apply for jobs. Prepare for them.
          </p>
          <button
            onClick={handlePrimaryCta}
            className="mt-8 px-8 py-4 rounded-2xl bg-gray-900 text-white font-semibold text-sm hover:bg-gray-800 transition-colors duration-300 shadow-md cursor-pointer"
          >
            Get Started with CareerDrive AI
          </button>
        </div>
      </section>

      {/* FOOTER WITH AQUA/TEAL GLOW & WATERMARK */}
     {/* FOOTER WITH SEAMLESS OCEAN BLEND & WATERMARK */}
<footer className="relative bg-gradient-to-b from-white via-[#F5FCFA] to-[#EDF9F7] border-t border-teal-100 pt-14 pb-0 overflow-hidden">
  <div className="relative z-10 max-w-7xl mx-auto px-6">
    <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-teal-200/50">
      <div className="md:col-span-5">
        <div className="flex items-center gap-2.5 mb-3">
          <CareerDriveLogo className="w-8 h-8" />
          <span className="font-bold text-lg text-gray-900">
            CareerDrive <span className="text-teal-600">AI</span>
          </span>
        </div>
        <p className="text-sm text-gray-600 leading-relaxed max-w-sm">
          Your personal AI-powered career companion. Analyze your skills. Discover
          your gaps. Build your roadmap. Take control of your career journey.
        </p>
      </div>

      <div className="md:col-span-2">
        <h4 className="font-semibold text-gray-900 text-sm mb-3">Platform</h4>
        <ul className="space-y-2 text-sm text-gray-600">
          <li>
            <a href="#features" onClick={handleExploreFeatures} className="hover:text-teal-700 transition-colors">
              Resume Analyzer
            </a>
          </li>
          <li>
            <a href="#features" onClick={handleExploreFeatures} className="hover:text-teal-700 transition-colors">
              Career Roadmap
            </a>
          </li>
          <li>
            <a href="#features" onClick={handleExploreFeatures} className="hover:text-teal-700 transition-colors">
              Skill Gap Analysis
            </a>
          </li>
          <li>
            <a href="#features" onClick={handleExploreFeatures} className="hover:text-teal-700 transition-colors">
              Progress Tracking
            </a>
          </li>
        </ul>
      </div>

      <div className="md:col-span-2">
        <h4 className="font-semibold text-gray-900 text-sm mb-3">Company</h4>
        <ul className="space-y-2 text-sm text-gray-600">
          <li>
            <a href="#home" className="hover:text-teal-700 transition-colors">
              About Us
            </a>
          </li>
          <li>
            <a href="mailto:hello@careerdrive.ai" className="hover:text-teal-700 transition-colors">
              Contact
            </a>
          </li>
        </ul>
      </div>

      <div className="md:col-span-3">
        <h4 className="font-semibold text-gray-900 text-sm mb-3">Legal</h4>
        <ul className="space-y-2 text-sm text-gray-600">
          <li>
            <a href="#privacy" className="hover:text-teal-700 transition-colors">
              Privacy Policy
            </a>
          </li>
          <li>
            <a href="#terms" className="hover:text-teal-700 transition-colors">
              Terms of Service
            </a>
          </li>
        </ul>
        <p className="text-xs text-gray-500 mt-4">
          Contact: hello@careerdrive.ai
        </p>
      </div>
    </div>

    
  </div>

  {/* Seamless WebP Ocean Banner with pure alpha fade (no hard top line) */}
  <div className="relative -mt-6 w-full h-full">
  <img
    src={footerImage}
    alt="Half-submerged ocean with sea turtles and dolphins"
    className="w-full h-full object-cover object-bottom pointer-events-none"
  />

  {/* Copyright & Tagline pushed cleanly below the divider line */}
  <div className="absolute inset-x-0 top-0 z-30 max-w-7xl mx-auto px-6">
    <div className="pt-12 pb-8 flex flex-col sm:flex-row items-center justify-between text-xs gap-2">
      <p className="text-gray-500">© 2026 CareerDrive AI. All rights reserved.</p>
      <p className="text-gray-500 font-medium">
        Your Career. Your Direction. Your Next Move.
      </p>
    </div>
  </div>

  {/* Crisp white CAREERDRIVE AI sitting directly on the waterline */}
  <div className="absolute inset-0 z-20 flex items-end justify-center pb-10 sm:pb-12 md:pb-14 px-4 pointer-events-none">
    <span className="text-4xl sm:text-7xl md:text-8xl font-black tracking-tight text-white drop-shadow-[0_2px_18px_rgba(12,74,110,0.25)] select-none text-center leading-none">
      CAREERDRIVE AI
    </span>
  </div>
</div>
</footer>
    </div>
  )
}

export default HomePage