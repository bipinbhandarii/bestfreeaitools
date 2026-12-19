import React from 'react';
import { Code2, Image as ImageIcon, Mic, Play, Send, Sparkles, Star } from 'lucide-react';
import { Article } from '../types';

export function HeroVisualComposition() {
  return (
    <div
      className="relative w-full max-w-[460px] mx-auto aspect-[4/3.1] select-none"
      aria-hidden="true"
    >
      {/* Ambient glow */}
      <div className="absolute -top-6 right-4 w-56 h-56 rounded-full bg-blue-300/30 dark:bg-blue-600/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-2 left-4 w-48 h-48 rounded-full bg-sky-200/50 dark:bg-indigo-600/20 blur-2xl pointer-events-none" />

      {/* Decorative sparkle stars */}
      <svg
        viewBox="0 0 24 24"
        className="w-7 h-7 text-blue-600 dark:text-blue-400 absolute top-[28%] left-[4%]"
        fill="currentColor"
      >
        <path d="M12 2c.3 4.8 3.2 7.7 8 8-4.8.3-7.7 3.2-8 8-.3-4.8-3.2-7.7-8-8 4.8-.3 7.7-3.2 8-8z" />
      </svg>
      <svg
        viewBox="0 0 24 24"
        className="w-4 h-4 text-sky-400 absolute top-[12%] right-[12%]"
        fill="currentColor"
      >
        <path d="M12 2c.3 4.8 3.2 7.7 8 8-4.8.3-7.7 3.2-8 8-.3-4.8-3.2-7.7-8-8 4.8-.3 7.7-3.2 8-8z" />
      </svg>

      {/* ChatGPT floating card */}
      <div className="absolute top-[4%] left-[12%] w-[138px] bg-white dark:bg-slate-900 rounded-2xl p-4 card-shadow border border-white/80 dark:border-slate-700/80 -rotate-3">
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-800 dark:to-slate-700 border border-slate-100 dark:border-slate-700 flex items-center justify-center mb-3 mx-auto">
          <span className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            AI
          </span>
        </div>
        <div className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
          ChatGPT
        </div>
        <div className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
          <span>4.8</span>
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
        </div>
      </div>

      {/* Runway floating card */}
      <div className="absolute top-[2%] right-[12%] w-[138px] bg-white dark:bg-slate-900 rounded-2xl p-4 card-shadow border border-white/80 dark:border-slate-700/80 rotate-6">
        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-violet-100 to-indigo-100 dark:from-violet-900/50 dark:to-indigo-900/50 flex items-center justify-center mb-3 mx-auto">
          <span className="w-9 h-9 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 text-white flex items-center justify-center shadow-sm">
            <Play className="w-4 h-4 fill-current ml-0.5" />
          </span>
        </div>
        <div className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
          Runway
        </div>
        <div className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
          <span>4.7</span>
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
        </div>
      </div>

      {/* Floating voice pill icon */}
      <div className="absolute top-[30%] right-[3%] w-11 h-11 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-700 card-shadow flex items-center justify-center rotate-6">
        <Mic className="w-5 h-5 text-rose-500" />
      </div>

      {/* Floating photo icon */}
      <div className="absolute bottom-[28%] left-[9%] w-12 h-12 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-700 card-shadow flex items-center justify-center -rotate-6">
        <ImageIcon className="w-6 h-6 text-sky-500" />
      </div>

      {/* 100% Free Tools illustration card */}
      <div className="absolute bottom-[2%] right-[6%] w-[262px] bg-white/95 dark:bg-slate-900 rounded-2xl border border-blue-100 dark:border-slate-700 card-shadow overflow-hidden">
        <div className="relative h-[156px] bg-gradient-to-br from-emerald-50 via-sky-50 to-blue-100 dark:from-slate-800 dark:via-slate-800 dark:to-blue-950 p-3 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300 bg-white/90 dark:bg-slate-900/90 px-2.5 py-0.5 rounded-full shadow-xs">
              100% Free Tools
            </span>
            <Sparkles className="w-4 h-4 text-blue-500" />
          </div>

          {/* Crisp layered creator + laptop SVG */}
          <svg viewBox="0 0 240 118" className="w-full h-[112px] mt-1">
            {/* Soft shapes */}
            <circle cx="195" cy="24" r="18" fill="#bfdbfe" opacity="0.7" />
            <circle cx="42" cy="86" r="22" fill="#bbf7d0" opacity="0.65" />
            {/* Desk */}
            <rect x="28" y="96" width="184" height="12" rx="6" fill="#2563eb" opacity="0.16" />
            {/* Mini prompt bubbles */}
            <rect x="24" y="20" width="58" height="28" rx="8" fill="#ffffff" opacity="0.95" />
            <rect x="32" y="29" width="32" height="4" rx="2" fill="#2563eb" />
            <rect x="32" y="37" width="42" height="4" rx="2" fill="#cbd5e1" />
            <rect x="166" y="16" width="48" height="22" rx="7" fill="#ffffff" opacity="0.95" />
            <circle cx="179" cy="27" r="4" fill="#10b981" />
            <rect x="187" y="25" width="18" height="4" rx="2" fill="#94a3b8" />
            {/* Creator torso */}
            <path d="M98 96c0-20 12-30 28-30s28 10 28 30H98z" fill="#2563eb" />
            {/* Neck & head */}
            <rect x="120" y="54" width="12" height="14" rx="5" fill="#f1c29b" />
            <circle cx="126" cy="40" r="17" fill="#f6cfb0" />
            {/* Hair */}
            <path d="M108 38c0-11 8-20 19-20 10 0 18 7 18 18-3-4-8-6-16-6-7 0-14 3-21 8z" fill="#1e293b" />
            {/* Eyes & smile */}
            <circle cx="120" cy="41" r="1.8" fill="#0f172a" />
            <circle cx="132" cy="41" r="1.8" fill="#0f172a" />
            <path d="M122 47c2.5 2.5 5.5 2.5 8 0" stroke="#9a3412" strokeWidth="1.6" strokeLinecap="round" fill="none" />
            {/* Headphones */}
            <path d="M109 39v-2a17 17 0 0134 0v2" stroke="#3b82f6" strokeWidth="3" fill="none" />
            <rect x="105" y="36" width="6" height="11" rx="3" fill="#2563eb" />
            <rect x="141" y="36" width="6" height="11" rx="3" fill="#2563eb" />
            {/* Laptop */}
            <rect x="86" y="72" width="80" height="30" rx="5" fill="#1e293b" />
            <rect x="90" y="76" width="72" height="22" rx="3" fill="#3b82f6" />
            <circle cx="126" cy="87" r="4.5" fill="#ffffff" opacity="0.9" />
            <rect x="74" y="100" width="104" height="6" rx="3" fill="#0f172a" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export function ArticleIllustration({
  type,
  className = 'w-full h-full',
}: {
  type: Article['illustrationKey'];
  className?: string;
}) {
  switch (type) {
    case 'students':
      return (
        <div
          className={`${className} bg-gradient-to-br from-sky-100 via-blue-100 to-indigo-200 dark:from-slate-800 dark:via-blue-950 dark:to-indigo-950 flex items-center justify-center overflow-hidden relative`}
        >
          <svg viewBox="0 0 360 200" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="screenGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#1d4ed8" />
              </linearGradient>
            </defs>
            <circle cx="305" cy="40" r="55" fill="#60a5fa" opacity="0.25" />
            <circle cx="55" cy="175" r="70" fill="#2563eb" opacity="0.14" />
            {/* Laptop */}
            <rect x="42" y="64" width="144" height="90" rx="10" fill="#1e293b" />
            <rect x="49" y="71" width="130" height="74" rx="6" fill="url(#screenGrad)" />
            <path d="M114 90c.4 6.5 4.2 10.3 10.5 10.7-6.3.4-10.1 4.2-10.5 10.7-.4-6.5-4.2-10.3-10.5-10.7 6.3-.4 10.1-4.2 10.5-10.7z" fill="#ffffff" />
            <rect x="24" y="152" width="180" height="10" rx="5" fill="#334155" />
            {/* Books stack */}
            <rect x="195" y="138" width="52" height="14" rx="3" fill="#2563eb" />
            <rect x="199" y="125" width="44" height="13" rx="3" fill="#38bdf8" />
            {/* Friendly blue AI robot */}
            <line x1="274" y1="42" x2="274" y2="56" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" />
            <circle cx="274" cy="39" r="6" fill="#60a5fa" />
            <rect x="234" y="56" width="80" height="58" rx="22" fill="#ffffff" />
            <rect x="244" y="66" width="60" height="36" rx="14" fill="#0f172a" />
            <circle cx="262" cy="84" r="6" fill="#38bdf8" />
            <circle cx="286" cy="84" r="6" fill="#38bdf8" />
            <path d="M268 94c3 2.5 9 2.5 12 0" stroke="#38bdf8" strokeWidth="2.4" strokeLinecap="round" fill="none" />
            {/* Body */}
            <rect x="244" y="118" width="60" height="44" rx="18" fill="#ffffff" />
            <circle cx="274" cy="138" r="9" fill="#2563eb" />
            <path d="M232 126c-8 6-10 18-4 24" stroke="#ffffff" strokeWidth="10" strokeLinecap="round" />
            <path d="M316 126c8 6 10 18 4 24" stroke="#ffffff" strokeWidth="10" strokeLinecap="round" />
            {/* Floating sparkle */}
            <path d="M188 32c.3 4.2 2.8 6.7 7 7-4.2.3-6.7 2.8-7 7-.3-4.2-2.8-6.7-7-7 4.2-.3 6.7-2.8 7-7z" fill="#2563eb" opacity="0.7" />
          </svg>
        </div>
      );
    case 'video':
      return (
        <div
          className={`${className} bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950 flex items-center justify-center overflow-hidden relative`}
        >
          <svg viewBox="0 0 360 200" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
            <defs>
              <linearGradient id="playGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>
            {/* Editor window */}
            <rect x="26" y="22" width="308" height="156" rx="12" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
            <rect x="26" y="22" width="308" height="22" rx="12" fill="#1e293b" />
            <circle cx="42" cy="33" r="3.5" fill="#ef4444" />
            <circle cx="54" cy="33" r="3.5" fill="#f59e0b" />
            <circle cx="66" cy="33" r="3.5" fill="#10b981" />
            {/* Preview frame */}
            <rect x="44" y="54" width="272" height="72" rx="8" fill="#1e1b4b" />
            <circle cx="180" cy="90" r="26" fill="url(#playGrad)" opacity="0.95" />
            <polygon points="174,79 194,90 174,101" fill="#ffffff" />
            {/* Side bars */}
            <rect x="58" y="70" width="52" height="6" rx="3" fill="#475569" opacity="0.8" />
            <rect x="58" y="84" width="36" height="6" rx="3" fill="#6366f1" opacity="0.7" />
            <rect x="252" y="72" width="48" height="6" rx="3" fill="#475569" opacity="0.8" />
            {/* Timeline tracks */}
            <rect x="44" y="138" width="90" height="10" rx="3" fill="#3b82f6" />
            <rect x="139" y="138" width="70" height="10" rx="3" fill="#a855f7" />
            <rect x="214" y="138" width="102" height="10" rx="3" fill="#06b6d4" />
            <rect x="44" y="154" width="140" height="8" rx="3" fill="#10b981" opacity="0.85" />
            <rect x="190" y="154" width="126" height="8" rx="3" fill="#f59e0b" opacity="0.8" />
            {/* Playhead */}
            <line x1="180" y1="132" x2="180" y2="170" stroke="#ffffff" strokeWidth="2" />
            <circle cx="180" cy="132" r="3.5" fill="#ffffff" />
          </svg>
        </div>
      );
    case 'photo':
      return (
        <div
          className={`${className} bg-gradient-to-br from-slate-100 via-sky-50 to-indigo-100 dark:from-slate-800 dark:via-slate-800 dark:to-indigo-950 flex items-center justify-center overflow-hidden`}
        >
          <svg viewBox="0 0 360 200" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
            {/* App panel */}
            <rect x="24" y="20" width="312" height="160" rx="14" fill="#ffffff" opacity="0.96" />
            {/* Canvas mountain scene */}
            <rect x="38" y="34" width="212" height="132" rx="10" fill="#dbeafe" />
            <circle cx="96" cy="70" r="18" fill="#fef08a" opacity="0.9" />
            <path d="M38 142 L94 84 L142 126 L186 78 L250 142 L250 166 L38 166 Z" fill="#3b82f6" opacity="0.85" />
            <path d="M38 152 L112 106 L166 138 L220 96 L250 132 L250 166 L38 166 Z" fill="#1e3a8a" opacity="0.85" />
            {/* Right AI sparkle card */}
            <rect x="264" y="34" width="58" height="132" rx="10" fill="#f1f5f9" />
            <rect x="274" y="46" width="38" height="8" rx="4" fill="#cbd5e1" />
            <rect x="274" y="64" width="38" height="44" rx="8" fill="#2563eb" />
            <path d="M293 74c.3 5 3.1 7.8 8 8.1-4.9.3-7.7 3.1-8 8.1-.3-5-3.1-7.8-8-8.1 4.9-.3 7.7-3.1 8-8.1z" fill="#ffffff" />
            <rect x="274" y="120" width="38" height="7" rx="3.5" fill="#94a3b8" />
            <rect x="274" y="134" width="28" height="7" rx="3.5" fill="#cbd5e1" />
          </svg>
        </div>
      );
    case 'voice':
      return (
        <div
          className={`${className} bg-gradient-to-br from-purple-100 via-violet-50 to-blue-100 dark:from-purple-950 dark:via-slate-900 dark:to-blue-950 flex items-center justify-center`}
        >
          <div className="flex items-center gap-4 px-6">
            <div className="w-16 h-16 rounded-2xl bg-purple-600 text-white flex items-center justify-center shadow-lg">
              <Mic className="w-8 h-8" />
            </div>
            <div className="flex items-center gap-1.5 h-16" aria-hidden="true">
              {[24, 48, 34, 62, 42, 56, 28, 44, 22, 36].map((h, i) => (
                <span
                  key={i}
                  className="w-2 rounded-full bg-gradient-to-t from-blue-600 to-purple-500"
                  style={{ height: `${h}px` }}
                />
              ))}
            </div>
          </div>
        </div>
      );
    case 'logo':
      return (
        <div
          className={`${className} bg-gradient-to-br from-rose-50 via-orange-50 to-amber-100 dark:from-rose-950/60 dark:via-slate-900 dark:to-amber-950/40 flex items-center justify-center`}
        >
          <div className="grid grid-cols-3 gap-3 p-4">
            <div className="w-16 h-16 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-extrabold text-2xl shadow-md">
              A
            </div>
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-rose-500 to-orange-500 text-white flex items-center justify-center shadow-md">
              <Sparkles className="w-7 h-7" />
            </div>
            <div className="w-16 h-16 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-serif italic font-bold text-2xl shadow-md">
              B
            </div>
            <div className="col-span-3 h-3 rounded-full bg-slate-900/10 dark:bg-white/10 flex items-center gap-2 px-1">
              <span className="w-4 h-1.5 rounded-full bg-rose-500" />
              <span className="w-4 h-1.5 rounded-full bg-amber-500" />
              <span className="w-4 h-1.5 rounded-full bg-blue-600" />
              <span className="w-4 h-1.5 rounded-full bg-slate-800 dark:bg-slate-200" />
            </div>
          </div>
        </div>
      );
    case 'coding':
    default:
      return (
        <div
          className={`${className} bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center p-5`}
        >
          <div className="w-full max-w-[290px] rounded-xl bg-slate-950/90 border border-slate-700/80 p-4 shadow-lg text-left">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              </div>
              <Code2 className="w-4 h-4 text-blue-400" />
            </div>
            <div className="space-y-2">
              <div className="h-2.5 w-3/4 rounded bg-blue-500/70" />
              <div className="h-2.5 w-full rounded bg-slate-700" />
              <div className="h-2.5 w-5/6 rounded bg-emerald-500/60" />
              <div className="h-2.5 w-2/3 rounded bg-slate-700" />
            </div>
          </div>
        </div>
      );
  }
}

export function NewsletterEnvelopeArt() {
  return (
    <div
      className="relative hidden lg:flex items-center justify-center w-44 h-36 shrink-0"
      aria-hidden="true"
    >
      <div className="absolute -top-2 right-6 text-white/40">
        <Sparkles className="w-5 h-5" />
      </div>
      <div className="absolute bottom-2 left-2 text-white/30">
        <Sparkles className="w-4 h-4" />
      </div>
      <div className="w-32 h-24 rounded-2xl bg-white/18 border border-white/25 backdrop-blur-sm -rotate-12 flex items-center justify-center shadow-lg">
        <div className="w-24 h-16 rounded-xl bg-gradient-to-br from-blue-100 to-white flex items-center justify-center shadow-sm">
          <Send className="w-8 h-8 text-blue-600 -rotate-12" />
        </div>
      </div>
    </div>
  );
}
