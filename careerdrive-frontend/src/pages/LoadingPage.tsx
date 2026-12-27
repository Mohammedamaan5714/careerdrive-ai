import { useEffect, useState , useRef} from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext'



const LOADING_MESSAGES = [
  'Reading your resume...',
  'Identifying your skills...',
  'Analyzing skill gaps...',
  'Calculating ATS score...',
  'Building your career profile...',
  'Almost ready...',
]

const DrivingCarScene = () => (
  <div className="relative w-full max-w-sm mx-auto mb-7 rounded-2xl bg-[#F0FDFA]/80 border border-teal-100 overflow-hidden py-4 px-3">
    <style>{`
      @keyframes cityDrift {
        0% { transform: translateX(0px); }
        100% { transform: translateX(-120px); }
      }
      @keyframes roadDashMove {
        0% { transform: translateX(0px); }
        100% { transform: translateX(-48px); }
      }
      @keyframes carBob {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-2.5px); }
      }
      @keyframes puffFloat {
        0% {
          opacity: 0.9;
          transform: translate(0px, 0px) scale(0.75);
        }
        100% {
          opacity: 0;
          transform: translate(-18px, -10px) scale(1.25);
        }
      }
      @keyframes wheelSpin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
      }
      .animate-city-drift {
        animation: cityDrift 7s linear infinite;
      }
      .animate-road-dash {
        animation: roadDashMove 0.75s linear infinite;
      }
      .animate-car-bob {
        animation: carBob 0.9s ease-in-out infinite;
      }
      .animate-puff-1 {
        animation: puffFloat 1.5s ease-out infinite;
      }
      .animate-puff-2 {
        animation: puffFloat 1.5s ease-out 0.55s infinite;
      }
    `}</style>

    <svg
      viewBox="0 0 360 140"
      className="w-full h-32 overflow-visible"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Driving car loading animation"
    >
      {/* Background city skyline (two repeated segments for seamless loop) */}
      <g className="animate-city-drift" stroke="#CBD5E1" strokeWidth="1.6" strokeLinejoin="round">
        {/* Segment 1 */}
        <rect x="35" y="42" width="22" height="66" rx="1" fill="#FFFFFF" fillOpacity="0.6" />
        <rect x="62" y="26" width="26" height="82" rx="1" fill="#FFFFFF" fillOpacity="0.6" />
        <rect x="93" y="48" width="20" height="60" rx="1" fill="#FFFFFF" fillOpacity="0.6" />
        <rect x="118" y="20" width="28" height="88" rx="1" fill="#FFFFFF" fillOpacity="0.6" />
        <rect x="151" y="38" width="24" height="70" rx="1" fill="#FFFFFF" fillOpacity="0.6" />

        {/* Segment 2 */}
        <rect x="180" y="42" width="22" height="66" rx="1" fill="#FFFFFF" fillOpacity="0.6" />
        <rect x="207" y="26" width="26" height="82" rx="1" fill="#FFFFFF" fillOpacity="0.6" />
        <rect x="238" y="48" width="20" height="60" rx="1" fill="#FFFFFF" fillOpacity="0.6" />
        <rect x="263" y="20" width="28" height="88" rx="1" fill="#FFFFFF" fillOpacity="0.6" />
        <rect x="296" y="38" width="24" height="70" rx="1" fill="#FFFFFF" fillOpacity="0.6" />
      </g>

      {/* Soft clouds */}
      <path
        d="M52 58C48 58 45 55 46 51C47 48 50 47 53 48C55 44 61 44 63 48C66 47 69 50 68 54C67 56 65 58 62 58H52Z"
        stroke="#CBD5E1"
        strokeWidth="1.5"
        fill="#FFFFFF"
        fillOpacity="0.7"
      />
      <path
        d="M272 52C268 52 266 49 267 46C268 43 271 42 273 43C275 40 280 40 282 43C285 43 287 45 286 48C286 50 284 52 281 52H272Z"
        stroke="#CBD5E1"
        strokeWidth="1.5"
        fill="#FFFFFF"
        fillOpacity="0.7"
      />

      {/* Road line & moving dashes */}
      <line x1="24" y1="112" x2="336" y2="112" stroke="#1E3A5F" strokeWidth="2.4" strokeLinecap="round" />
      <g className="animate-road-dash" stroke="#0D9488" strokeWidth="2.4" strokeLinecap="round">
        <line x1="40" y1="112" x2="58" y2="112" />
        <line x1="88" y1="112" x2="106" y2="112" />
        <line x1="136" y1="112" x2="154" y2="112" />
        <line x1="184" y1="112" x2="202" y2="112" />
        <line x1="232" y1="112" x2="250" y2="112" />
        <line x1="280" y1="112" x2="298" y2="112" />
        <line x1="328" y1="112" x2="346" y2="112" />
      </g>

      {/* Car + Exhaust Puffs */}
      <g className="animate-car-bob">
        {/* Exhaust puffs behind rear */}
        <g className="animate-puff-1" style={{ transformOrigin: '108px 82px' }}>
          <circle cx="108" cy="82" r="7" stroke="#1E3A5F" strokeWidth="2.4" fill="#CCFBF1" />
        </g>
        <g className="animate-puff-2" style={{ transformOrigin: '124px 92px' }}>
          <circle cx="124" cy="92" r="4.5" stroke="#1E3A5F" strokeWidth="2.2" fill="#FFFFFF" />
        </g>

        {/* Exhaust pipe */}
        <rect
          x="133"
          y="87"
          width="11"
          height="9"
          rx="2.5"
          fill="#FFFFFF"
          stroke="#1E3A5F"
          strokeWidth="2.5"
        />

        {/* Convertible / Roadster body */}
        <path
          d="M144 76H164L174 61H180L173 76H205L193 56L198 54L212 76C226 76 239 81 243 92C245 97 242 101 236 101H148C145 101 144 98 144 95V76Z"
          fill="#FFFFFF"
          stroke="#1E3A5F"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />

        {/* Side trim line */}
        <line x1="176" y1="85" x2="188" y2="85" stroke="#1E3A5F" strokeWidth="2.4" strokeLinecap="round" />

        {/* Front wheel */}
        <g style={{ transformOrigin: '220px 101px', animation: 'wheelSpin 0.85s linear infinite' }}>
          <circle cx="220" cy="101" r="10.5" fill="#5EEAD4" stroke="#1E3A5F" strokeWidth="2.6" />
          <circle cx="220" cy="101" r="3" fill="#1E3A5F" />
        </g>

        {/* Rear wheel */}
        <g style={{ transformOrigin: '166px 101px', animation: 'wheelSpin 0.85s linear infinite' }}>
          <circle cx="166" cy="101" r="10.5" fill="#5EEAD4" stroke="#1E3A5F" strokeWidth="2.6" />
          <circle cx="166" cy="101" r="3" fill="#1E3A5F" />
        </g>
      </g>
    </svg>
  </div>
)

const LoadingPage = () => {
  const navigate = useNavigate()
  const { setAnalysis } = useAuth()

  const [messageIndex, setMessageIndex] = useState(0)
  const [cardVisible, setCardVisible] = useState(false)

  const hasStarted = useRef(false)

  useEffect(() => {
  // Timers: always (re)created, because cleanup always removes them
  const enterTimer = setTimeout(() => setCardVisible(true), 60)

  const messageInterval = setInterval(() => {
    setMessageIndex((prev) =>
      prev < LOADING_MESSAGES.length - 1 ? prev + 1 : prev
    )
  }, 2000)

  // API call: only the first run is allowed to start it
  if (!hasStarted.current) {
    hasStarted.current = true

    const runAnalysis = async () => {
      try {
        const response = await api.post('/api/resumes/analyze')
        setAnalysis(response.data)
        navigate('/dashboard')
      } catch (err: any) {
        console.error('Analysis failed:', err.response?.status, err.response?.data)
        navigate('/configure')
      }
    }

    runAnalysis()
  }

  return () => {
    clearTimeout(enterTimer)
    clearInterval(messageInterval)
  }
}, [])

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#F0FDFA] via-[#E8FAF6] to-[#CCFBF1]/70 flex items-center justify-center px-4 py-10 overflow-hidden selection:bg-teal-200 selection:text-teal-900">
      {/* Ambient Aqua / Teal Glow Orbs */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute -top-36 -left-36 w-[500px] h-[500px] rounded-full bg-teal-200/45 blur-3xl" />
        <div className="absolute -bottom-36 -right-36 w-[480px] h-[480px] rounded-full bg-cyan-200/45 blur-3xl" />
      </div>

      {/* Rising Card Container */}
      <div
        style={{
          opacity: cardVisible ? 1 : 0,
          transform: cardVisible ? 'translateY(0px)' : 'translateY(22px)',
          transition: 'opacity 0.65s ease-out, transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="bg-white/95 backdrop-blur-md rounded-3xl border border-teal-100 shadow-2xl shadow-teal-900/10 p-7 sm:p-8 w-full max-w-md text-center"
      >
        <DrivingCarScene />

        <h2 className="text-2xl font-bold text-gray-900 mb-1.5 tracking-tight">
          Analyzing Your Resume
        </h2>
        <p className="text-gray-500 text-sm mb-6">
          Our AI is building your personalized career profile
        </p>

        {/* Rotating status message */}
        <div className="bg-[#F0FDFA] border border-teal-100 rounded-2xl px-5 py-3 inline-block shadow-xs">
          <p className="text-sm font-semibold text-teal-800">
            {LOADING_MESSAGES[messageIndex]}
          </p>
        </div>

        {/* Progress dots */}
        <div className="flex justify-center gap-2 mt-6">
          {LOADING_MESSAGES.map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all duration-300 ${
                i <= messageIndex ? 'w-5 bg-teal-600' : 'w-2 bg-teal-100'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default LoadingPage