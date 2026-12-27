import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";

export interface UnderConstructionPageProps {
  /** Module name, e.g., "Job Board" */
  featureName?: string;
  /** Main bold headline */
  title?: string;
  /** Secondary subtitle */
  subtitle?: string;
  /** Friendly description of what is coming */
  description?: string;
  /** Optional status label shown in the badge */
  statusLabel?: string;
  /** Optional estimated release or milestone text */
  eta?: string;
  /** Optional list of upcoming highlights */
  highlights?: string[];
  /** Primary button label */
  primaryActionLabel?: string;
  /** Route for primary button */
  primaryActionPath?: string;
  /** Optional email notify handler */
  onNotifySubmit?: (email: string) => void;
}

const DEFAULT_HIGHLIGHTS = [
  "Curated roles matched to your CareerPilot skills & Learning Plan",
  "One-click tracking from Saved → Applied → Interview",
  "Direct resume tailoring hooks for each job listing",
];

export const UnderConstructionPage: React.FC<UnderConstructionPageProps> = ({
  featureName = "Job Board",
  title = "Oops!",
  subtitle = "Under construction",
  description = "We're building the CareerPilot Job Board to help you discover roles, match them with your skills, and track every application in one place.",
  statusLabel = "Building in progress",
  eta = "Coming soon",
  highlights = DEFAULT_HIGHLIGHTS,
  primaryActionLabel = "RETURN TO DASHBOARD",
  primaryActionPath = "/dashboard",
  onNotifySubmit,
}) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [notified, setNotified] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 60);
    return () => clearTimeout(timer);
  }, [featureName]);

  const handleNotify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    onNotifySubmit?.(email.trim());
    setNotified(true);
    setEmail("");
  };

  return (
    <Layout>
      <div className="relative min-h-[calc(100vh-6rem)] w-full bg-gradient-to-br from-[#F0FDFA] via-[#FFFFFF] to-[#FEF9C3]/65 text-gray-900 flex items-center justify-center px-6 py-12 overflow-hidden rounded-3xl border border-teal-200/80">
        {/* Ambient Aqua-Teal & Yellow Glow Orbs */}
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-32 right-12 w-[440px] h-[440px] rounded-full bg-teal-200/40 blur-3xl" />
          <div className="absolute bottom-10 left-40 w-[380px] h-[380px] rounded-full bg-yellow-200/45 blur-3xl" />
        </div>

        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0px)" : "translateY(22px)",
            transition:
              "opacity 0.65s ease-out, transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center"
        >
          {/* Left Content Column */}
          <div className="lg:col-span-5 flex flex-col items-start space-y-5 z-10">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-teal-200 text-teal-800 text-xs font-semibold tracking-wide uppercase shadow-xs">
              <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
              <span>{featureName}</span>
              <span className="text-teal-300">•</span>
              <span className="text-gray-600 normal-case font-medium">
                {statusLabel}
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-1">
              <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-gray-900 leading-[1.05]">
                {title}
              </h1>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-teal-700">
                {subtitle}
              </h2>
            </div>

            {/* Description */}
            <p className="text-gray-600 text-base leading-relaxed max-w-md">
              {description}
            </p>

            {/* Upcoming Highlights */}
            {highlights.length > 0 && (
              <ul className="space-y-2 pt-1">
                {highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-gray-700 hover:translate-x-0.5 transition-transform duration-200"
                  >
                    <span className="mt-1.5 w-2.5 h-2.5 rounded-full bg-yellow-400 ring-2 ring-teal-600/30 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Notify Form */}
            <form
              onSubmit={handleNotify}
              className="w-full max-w-md pt-2 flex flex-col sm:flex-row gap-2.5"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (notified) setNotified(false);
                }}
                placeholder="Enter email for launch updates"
                className="flex-1 px-4 py-2.5 rounded-full bg-white border border-teal-200 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/25 focus:border-teal-600 transition"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-full bg-yellow-400 hover:bg-yellow-300 border border-yellow-500/40 text-gray-900 text-xs font-bold tracking-wider uppercase transition cursor-pointer shrink-0"
              >
                {notified ? "SAVED ✓" : "NOTIFY ME"}
              </button>
            </form>

            {notified && (
              <p className="text-xs font-semibold text-teal-700">
                Thanks! We&apos;ll let you know as soon as {featureName} goes live.
              </p>
            )}

            {/* Primary Action & Secondary Navigation */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate(primaryActionPath)}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gray-900 hover:bg-teal-700 active:scale-[0.98] text-white text-xs font-bold tracking-widest uppercase shadow-md shadow-teal-900/15 transition-colors duration-300 cursor-pointer"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                {primaryActionLabel}
              </button>
              <button
                type="button"
                onClick={() => navigate("/learning-plan")}
                className="text-sm font-semibold text-teal-700 hover:text-gray-900 underline underline-offset-4 transition cursor-pointer"
              >
                Go to Learning Plan
              </button>
            </div>

            {eta && (
              <p className="text-xs text-gray-500 pt-1">
                Target milestone:{" "}
                <span className="font-semibold text-teal-800">{eta}</span>
              </p>
            )}
          </div>

          {/* Right Illustration Column */}
          <div className="lg:col-span-7 flex items-center justify-center">
            <div className="w-full max-w-2xl bg-white/90 backdrop-blur-sm rounded-3xl border border-teal-200/80 p-3 sm:p-4 shadow-xl shadow-teal-900/5">
              <ConstructionSceneSVG />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

/**
 * Custom SVG blending CareerDrive AI aqua-teal with yellow & white:
 * - Blob & Skyline: #CCFBF1 / #F0FDFA
 * - Teal Primary: #0D9488 / #0F766E
 * - Construction Yellow: #FACC15 / #EAB308
 * - Crisp White & Ink: #FFFFFF / #111827
 */
const ConstructionSceneSVG: React.FC = () => {
  return (
    <svg
      viewBox="0 0 760 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-auto select-none"
      role="img"
      aria-label="Under construction illustration with crane, cement mixer truck, and builders"
    >
      <style>{`
        @keyframes uc-float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes uc-drive {
          0%, 100% { transform: translateX(0px); }
          50% { transform: translateX(10px); }
        }
        @keyframes uc-drum {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(-6deg); }
        }
        .uc-sign {
          transform-origin: 478px 180px;
          animation: uc-float 3.2s ease-in-out infinite;
        }
        .uc-truck {
          animation: uc-drive 4.5s ease-in-out infinite;
        }
        .uc-drum {
          transform-origin: 245px 330px;
          animation: uc-drum 2.4s ease-in-out infinite;
        }
      `}</style>

      {/* Soft Aqua-Teal Organic Background Blob */}
      <path
        d="M110 385C75 315 110 215 190 175C255 142 300 88 380 82C465 76 520 120 585 155C655 192 705 268 680 345C662 398 610 410 555 410H150C132 410 119 402 110 385Z"
        fill="#CCFBF1"
        fillOpacity="0.8"
      />

      {/* Subtle Background City Skyline */}
      <g fill="#F0FDFA" stroke="#99F6E4" strokeWidth="1.5">
        <rect x="405" y="210" width="38" height="200" rx="3" />
        <rect x="452" y="185" width="44" height="225" rx="3" />
        <rect x="505" y="235" width="32" height="175" rx="3" />
        <rect x="612" y="220" width="42" height="190" rx="3" />
        <rect x="660" y="265" width="28" height="145" rx="3" />
      </g>

      {/* Browser / App Screen Under Construction */}
      <g>
        <rect x="330" y="225" width="255" height="185" rx="14" fill="#0F766E" />
        <rect x="344" y="242" width="227" height="154" rx="8" fill="#0D9488" />
        <circle cx="358" cy="254" r="3" fill="#CCFBF1" />
        <circle cx="369" cy="254" r="3" fill="#FACC15" />
        <circle cx="380" cy="254" r="3" fill="#FFFFFF" />
        <rect x="358" y="272" width="90" height="10" rx="5" fill="#FACC15" />
        <rect x="358" y="290" width="140" height="8" rx="4" fill="#99F6E4" />
        <rect x="358" y="346" width="198" height="32" rx="6" fill="#115E59" />
      </g>

      {/* Hazard Stripe Tape */}
      <g>
        <rect x="320" y="306" width="275" height="22" rx="3" fill="#FACC15" />
        <g fill="#FFFFFF" opacity="0.95">
          <polygon points="335,306 355,306 341,328 321,328" />
          <polygon points="375,306 395,306 381,328 361,328" />
          <polygon points="415,306 435,306 421,328 401,328" />
          <polygon points="455,306 475,306 461,328 441,328" />
          <polygon points="495,306 515,306 501,328 481,328" />
          <polygon points="535,306 555,306 541,328 521,328" />
          <polygon points="575,306 595,306 581,328 561,328" />
        </g>
      </g>

      {/* Construction Crane */}
      <g>
        <rect x="615" y="130" width="22" height="280" stroke="#0D9488" strokeWidth="4" fill="#FFFFFF" />
        <path
          d="M615 160L637 185M637 160L615 185M615 210L637 235M637 210L615 235M615 260L637 285M637 260L615 285M615 310L637 335M637 310L615 335M615 360L637 385M637 360L615 385"
          stroke="#0D9488"
          strokeWidth="3"
        />
        <rect x="606" y="122" width="40" height="24" rx="4" fill="#111827" />
        <rect x="385" y="100" width="295" height="18" stroke="#0D9488" strokeWidth="4" fill="#FFFFFF" />
        <path
          d="M405 100L425 118M425 100L445 118M445 100L465 118M465 100L485 118M485 100L505 118M505 100L525 118M525 100L545 118M545 100L565 118M565 100L585 118M585 100L605 118"
          stroke="#0D9488"
          strokeWidth="3"
        />
        <line x1="626" y1="68" x2="435" y2="100" stroke="#0F766E" strokeWidth="3" />
        <line x1="626" y1="68" x2="670" y2="100" stroke="#0F766E" strokeWidth="3" />
        <rect x="618" y="64" width="16" height="60" rx="3" fill="#0D9488" />
        {/* Hanging Warning Sign */}
        <g className="uc-sign">
          <line x1="478" y1="118" x2="478" y2="165" stroke="#111827" strokeWidth="3" />
          <circle cx="478" cy="176" r="16" fill="#0F766E" />
          <circle cx="478" cy="176" r="7" fill="#FEF9C3" />
          <rect
            x="434"
            y="196"
            width="88"
            height="88"
            rx="12"
            transform="rotate(45 478 240)"
            fill="#FACC15"
            stroke="#0F766E"
            strokeWidth="3"
          />
          <rect x="473" y="216" width="10" height="32" rx="5" fill="#111827" />
          <circle cx="478" cy="261" r="6" fill="#111827" />
        </g>
      </g>

      {/* Builder Sitting with Laptop */}
      <g>
        <rect x="248" y="175" width="38" height="28" rx="4" fill="#111827" />
        <path d="M242 203H292L286 208H248L242 203Z" fill="#0F766E" />
        <path
          d="M292 178C292 168 302 162 312 162H324C334 162 342 170 342 182V210H292V178Z"
          fill="#FFFFFF"
          stroke="#99F6E4"
          strokeWidth="2"
        />
        <circle cx="315" cy="144" r="15" fill="#FEF9C3" stroke="#111827" strokeWidth="2" />
        <path
          d="M298 143C298 131 305 123 316 123C327 123 333 131 333 143H298Z"
          fill="#FACC15"
        />
        <rect x="295" y="140" width="41" height="5" rx="2.5" fill="#EAB308" />
        <rect x="285" y="206" width="52" height="14" rx="7" fill="#111827" />
      </g>

      {/* Cement Mixer Construction Truck */}
      <g className="uc-truck">
        <ellipse cx="205" cy="410" rx="118" ry="8" fill="#99F6E4" opacity="0.65" />

        <g className="uc-drum">
          <path
            d="M178 340L215 288L276 280L314 316L298 352L224 360L178 340Z"
            fill="#FFFFFF"
            stroke="#111827"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path d="M210 296L238 356" stroke="#0D9488" strokeWidth="10" strokeLinecap="round" />
          <path d="M250 284L276 352" stroke="#FACC15" strokeWidth="10" strokeLinecap="round" />
          <path d="M312 308L332 300L338 314L316 322Z" fill="#0F766E" stroke="#111827" strokeWidth="3" />
        </g>

        <rect x="92" y="360" width="222" height="22" rx="6" fill="#111827" />

        <path
          d="M96 360V324C96 306 110 292 128 292H164C171 292 176 297 176 304V360H96Z"
          fill="#0D9488"
          stroke="#111827"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path
          d="M108 326C108 314 117 305 129 305H158V330H108V326Z"
          fill="#FFFFFF"
          stroke="#111827"
          strokeWidth="3"
        />
        <rect x="148" y="340" width="14" height="5" rx="2.5" fill="#FACC15" />
        <rect x="92" y="344" width="10" height="8" rx="3" fill="#FACC15" />

        <circle cx="136" cy="386" r="22" fill="#111827" />
        <circle cx="136" cy="386" r="11" fill="#FFFFFF" />
        <circle cx="136" cy="386" r="4" fill="#0D9488" />

        <circle cx="272" cy="386" r="22" fill="#111827" />
        <circle cx="272" cy="386" r="11" fill="#FFFFFF" />
        <circle cx="272" cy="386" r="4" fill="#0D9488" />
      </g>

      {/* Builder Standing with Megaphone */}
      <g>
        <path d="M510 345L496 408" stroke="#111827" strokeWidth="14" strokeLinecap="round" />
        <path d="M524 345L538 408" stroke="#111827" strokeWidth="14" strokeLinecap="round" />
        <rect x="498" y="294" width="38" height="54" rx="10" fill="#FFFFFF" stroke="#99F6E4" strokeWidth="2" />
        <circle cx="517" cy="276" r="13" fill="#FEF9C3" stroke="#111827" strokeWidth="2" />
        <path
          d="M502 275C502 265 508 258 518 258C527 258 532 265 532 275H502Z"
          fill="#FACC15"
        />
        <rect x="499" y="272" width="36" height="4.5" rx="2" fill="#EAB308" />
        <path d="M502 308L482 292" stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round" />
        <path d="M460 282L484 294L479 304L456 296Z" fill="#0D9488" />
        <ellipse cx="458" cy="289" rx="5" ry="9" transform="rotate(-18 458 289)" fill="#111827" />
      </g>

      {/* Traffic Cone */}
      <g>
        <polygon points="576,408 594,358 608,358 626,408" fill="#FACC15" />
        <polygon points="588,376 614,376 617,386 585,386" fill="#FFFFFF" />
        <rect x="568" y="404" width="66" height="8" rx="4" fill="#0D9488" />
      </g>

      {/* Ground Line */}
      <line x1="65" y1="410" x2="700" y2="410" stroke="#0D9488" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
};

export default UnderConstructionPage;