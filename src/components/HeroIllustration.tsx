import { Mic, Sparkles, Star } from 'lucide-react';
import { ToolLogo } from './ToolLogo';

interface HeroIllustrationProps {
  onOpenTool: (slug: string) => void;
}

export function HeroIllustration({ onOpenTool }: HeroIllustrationProps) {
  return (
    <div className="relative mx-auto hidden h-[380px] w-full max-w-[500px] select-none lg:block">
      {/* Decorative dot grid & layered radial glow */}
      <div
        className="hero-dot-grid absolute -right-3 top-3 h-32 w-32 rounded-2xl opacity-75"
        aria-hidden="true"
      />
      <div
        className="absolute right-6 top-8 h-72 w-72 rounded-full bg-gradient-to-br from-blue-300/60 via-sky-100/45 to-indigo-200/60 blur-3xl dark:from-blue-600/25 dark:via-indigo-600/20 dark:to-sky-500/15"
        aria-hidden="true"
      />

      {/* Top left clickable showcase card: ChatGPT */}
      <button
        type="button"
        onClick={() => onOpenTool('chatgpt')}
        aria-label="Open ChatGPT review"
        className="group absolute left-4 top-8 w-[154px] -rotate-3 rounded-2xl border border-white/90 bg-white/95 p-4 text-left shadow-[0_18px_38px_-14px_rgba(37,99,235,0.26)] backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:rotate-0 hover:scale-[1.03] dark:border-slate-700/80 dark:bg-slate-900/95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        <div className="mb-3 flex items-center justify-between">
          <ToolLogo slug="chatgpt" name="ChatGPT" size="sm" />
          <span className="rounded-md bg-[#DCFCE7] px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#15803D] dark:bg-emerald-950/70 dark:text-emerald-300">
            Free
          </span>
        </div>
        <div className="text-sm font-bold text-slate-900 group-hover:text-[#2563EB] dark:text-white dark:group-hover:text-blue-400">
          ChatGPT
        </div>
        <div className="mt-0.5 flex items-center gap-1 text-xs font-semibold text-slate-500 tabular-nums dark:text-slate-400">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          <span>4.8</span>
          <span className="font-normal text-slate-400">· 12.4k</span>
        </div>
      </button>

      {/* Top right clickable showcase card: Runway */}
      <button
        type="button"
        onClick={() => onOpenTool('runway')}
        aria-label="Open Runway review"
        className="group absolute right-10 top-2 w-[148px] rotate-6 rounded-2xl border border-white/90 bg-white/95 p-4 text-left shadow-[0_18px_38px_-14px_rgba(109,40,217,0.24)] backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:rotate-0 hover:scale-[1.03] dark:border-slate-700/80 dark:bg-slate-900/95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        <div className="mb-3 flex items-center justify-between">
          <ToolLogo slug="runway" name="Runway" size="sm" />
          <span className="rounded-md bg-violet-50 px-1.5 py-0.5 text-[10px] font-bold text-violet-700 dark:bg-violet-950/70 dark:text-violet-300">
            Video
          </span>
        </div>
        <div className="text-sm font-bold text-slate-900 group-hover:text-[#2563EB] dark:text-white dark:group-hover:text-blue-400">
          Runway
        </div>
        <div className="mt-0.5 flex items-center gap-1 text-xs font-semibold text-slate-500 tabular-nums dark:text-slate-400">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          <span>4.6</span>
          <span className="font-normal text-slate-400">· 6.2k</span>
        </div>
      </button>

      {/* Bottom left clickable mini card: Canva AI */}
      <button
        type="button"
        onClick={() => onOpenTool('canva-ai')}
        aria-label="Open Canva AI review"
        className="group absolute bottom-14 left-0 flex items-center gap-2.5 -rotate-3 rounded-2xl border border-white/90 bg-white/95 px-3.5 py-2.5 shadow-[0_14px_30px_-10px_rgba(14,165,233,0.28)] backdrop-blur-md transition-transform duration-200 hover:rotate-0 hover:scale-[1.03] dark:border-slate-700/80 dark:bg-slate-900/95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        <ToolLogo slug="canva-ai" name="Canva AI" size="sm" />
        <div className="text-left">
          <div className="text-xs font-bold text-slate-900 group-hover:text-[#2563EB] dark:text-white dark:group-hover:text-blue-400">
            Canva AI
          </div>
          <div className="text-[11px] text-slate-500 dark:text-slate-400">Photo &amp; Logo</div>
        </div>
      </button>

      {/* Decorative voice badge */}
      <button
        type="button"
        onClick={() => onOpenTool('elevenlabs')}
        aria-label="Open ElevenLabs voice tool"
        className="absolute right-0 top-32 flex h-11 w-11 rotate-6 items-center justify-center rounded-2xl border border-slate-200/80 bg-white text-indigo-600 shadow-lg shadow-blue-900/10 transition-transform hover:rotate-0 hover:scale-110 dark:border-slate-700 dark:bg-slate-900 dark:text-indigo-400 cursor-pointer"
      >
        <Mic className="h-5 w-5" />
      </button>

      {/* Subtle sparkle accent */}
      <div className="pointer-events-none absolute left-2 top-3 text-[#2563EB] dark:text-blue-400" aria-hidden="true">
        <Sparkles className="h-5 w-5 fill-current" />
      </div>

      {/* Main bottom-right card: 100% Free Tools illustration */}
      <div className="pointer-events-none absolute bottom-3 right-3 w-[274px] overflow-hidden rounded-2xl border border-blue-100/90 bg-gradient-to-br from-[#EEF6FF] via-white to-[#DBEAFE] p-3.5 shadow-[0_22px_48px_-16px_rgba(37,99,235,0.3)] dark:border-slate-700 dark:from-slate-800 dark:via-slate-900 dark:to-blue-950/60" aria-hidden="true">
        <div className="mb-2 flex items-center justify-between">
          <span className="rounded-lg bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-300">
            100% Free Tiers
          </span>
          <span className="text-[11px] font-semibold text-blue-600 dark:text-blue-400">
            Verified Daily
          </span>
        </div>

        <svg viewBox="0 0 240 132" className="h-[132px] w-full rounded-xl" preserveAspectRatio="xMidYMid slice" fill="none">
          <rect width="240" height="132" rx="12" fill="url(#heroPanelGrad)" />
          <defs>
            <linearGradient id="heroPanelGrad" x1="0" y1="0" x2="240" y2="132" gradientUnits="userSpaceOnUse">
              <stop stopColor="#E0EEFF" />
              <stop offset="1" stopColor="#BFDBFE" />
            </linearGradient>
            <linearGradient id="laptopGlow" x1="88" y1="54" x2="184" y2="112" gradientUnits="userSpaceOnUse">
              <stop stopColor="#3B82F6" />
              <stop offset="1" stopColor="#1D4ED8" />
            </linearGradient>
          </defs>

          <circle cx="48" cy="34" r="22" fill="#FFFFFF" fillOpacity="0.6" />
          <circle cx="204" cy="28" r="16" fill="#FFFFFF" fillOpacity="0.55" />
          <rect x="20" y="64" width="52" height="36" rx="8" fill="#FFFFFF" fillOpacity="0.9" />
          <rect x="28" y="73" width="32" height="5" rx="2.5" fill="#60A5FA" />
          <rect x="28" y="83" width="22" height="4" rx="2" fill="#CBD5E1" />

          <rect x="172" y="18" width="52" height="34" rx="8" fill="#FFFFFF" fillOpacity="0.94" />
          <rect x="180" y="34" width="6" height="10" rx="2" fill="#60A5FA" />
          <rect x="190" y="28" width="6" height="16" rx="2" fill="#2563EB" />
          <rect x="200" y="24" width="6" height="20" rx="2" fill="#1D4ED8" />
          <circle cx="215" cy="27" r="3" fill="#10B981" />

          <circle cx="122" cy="40" r="17" fill="#1E3A8A" />
          <circle cx="122" cy="43" r="13.5" fill="#FDE1C9" />
          <path d="M108 38c3-9 22-11 28-1-5-2-10-1-15-4-4 3-9 3-13 5Z" fill="#0F172A" />
          <circle cx="117.5" cy="43.5" r="1.6" fill="#0F172A" />
          <circle cx="126.5" cy="43.5" r="1.6" fill="#0F172A" />
          <path d="M118.5 49c2 1.8 5 1.8 7 0" stroke="#9A3412" strokeWidth="1.6" strokeLinecap="round" />

          <path d="M90 100c3-22 15-36 32-36s29 14 32 36H90Z" fill="#2563EB" />
          <rect x="14" y="102" width="212" height="12" rx="6" fill="#FFFFFF" fillOpacity="0.92" />

          <rect x="86" y="72" width="76" height="36" rx="6" fill="url(#laptopGlow)" stroke="#FFFFFF" strokeWidth="2.5" />
          <path d="M124 81l2.1 5.4 5.4 2.1-5.4 2.1-2.1 5.4-2.1-5.4-5.4-2.1 5.4-2.1 2.1-5.4Z" fill="#FFFFFF" />
          <rect x="74" y="106" width="100" height="5" rx="2.5" fill="#1E40AF" />
        </svg>
      </div>
    </div>
  );
}
