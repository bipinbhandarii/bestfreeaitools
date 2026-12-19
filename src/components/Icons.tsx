import React from 'react';
import {
  Code2,
  GraduationCap,
  Image as ImageIcon,
  Layers,
  Mic,
  PenTool,
  Play,
  Sparkles,
  Star,
} from 'lucide-react';
import { ToolCategory } from '../types';

export function BrandLogoMark({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <span
      className={`${className} inline-flex items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-sm shrink-0`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="w-[58%] h-[58%]" fill="currentColor">
        <path d="M12 2.2c.3 4.8 3.2 7.7 8 8-4.8.3-7.7 3.2-8 8-.3-4.8-3.2-7.7-8-8 4.8-.3 7.7-3.2 8-8z" />
        <circle cx="18.2" cy="5.8" r="1.4" opacity="0.85" />
      </svg>
    </span>
  );
}

export function VerifiedBadge() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0"
      fill="currentColor"
      aria-label="Verified free tool"
    >
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function StarRating({
  rating,
  reviewCount,
  compact = false,
}: {
  rating: number;
  reviewCount?: string;
  compact?: boolean;
}) {
  const fullStars = Math.round(rating);
  return (
    <div className="inline-flex items-center gap-1.5 tabular-nums">
      <div className="inline-flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
        {[1, 2, 3, 4, 5].map((n) => (
          <Star
            key={n}
            className={`${compact ? 'w-3.5 h-3.5' : 'w-4 h-4'} ${
              n <= fullStars
                ? 'fill-amber-400 text-amber-400'
                : 'fill-slate-200 text-slate-200 dark:fill-slate-700 dark:text-slate-700'
            }`}
          />
        ))}
      </div>
      <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
        {rating.toFixed(1)}
      </span>
      {reviewCount && (
        <span className="text-xs text-slate-500 dark:text-slate-400">
          ({reviewCount})
        </span>
      )}
    </div>
  );
}

export function CategoryIcon({
  category,
  className = 'w-4 h-4',
}: {
  category: ToolCategory;
  className?: string;
}) {
  switch (category) {
    case 'All':
      return <Sparkles className={className} />;
    case 'Video':
      return <Play className={`${className} fill-current`} />;
    case 'Photo':
      return <ImageIcon className={className} />;
    case 'Writing':
      return <PenTool className={className} />;
    case 'Students':
      return <GraduationCap className={className} />;
    case 'Logo':
      return <Layers className={className} />;
    case 'Voice':
      return <Mic className={className} />;
    case 'Coding':
      return <Code2 className={className} />;
  }
}

export function ToolLogo({
  slug,
  size = 'md',
}: {
  slug: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const dims =
    size === 'lg'
      ? 'w-20 h-20 rounded-2xl text-3xl'
      : size === 'sm'
      ? 'w-10 h-10 rounded-xl text-base'
      : 'w-14 h-14 rounded-2xl text-xl';

  switch (slug) {
    case 'chatgpt':
      return (
        <div
          className={`${dims} inline-flex items-center justify-center bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-900 dark:text-white shrink-0`}
        >
          <svg viewBox="0 0 32 32" className="w-[62%] h-[62%]" fill="none" stroke="currentColor" strokeWidth="1.9">
            <path d="M16 5.5c3.2 0 5.9 2.2 6.6 5.2 2.9.8 4.9 3.5 4.9 6.6 0 2.5-1.3 4.8-3.3 6.1-.4 3-3 5.1-6.1 5.1-1.9 0-3.7-.9-4.9-2.3-3.1.2-5.9-1.9-6.6-4.9-2.1-1.5-3.2-4.1-2.7-6.8.5-2.7 2.5-4.7 5-5.3 1.1-2.3 3.5-3.7 6.1-3.7z" strokeLinejoin="round" />
            <path d="M16 9.5l5.5 3.2v6.6L16 22.5l-5.5-3.2v-6.6L16 9.5z" strokeLinejoin="round" />
            <path d="M16 9.5v6.5m5.5-3.3L16 16m0 0l-5.5-3.3m5.5 3.3v6.5" strokeLinecap="round" />
          </svg>
        </div>
      );
    case 'canva-ai':
      return (
        <div
          className={`${dims} inline-flex items-center justify-center bg-gradient-to-br from-cyan-400 via-sky-500 to-indigo-500 text-white font-bold tracking-tight shrink-0`}
        >
          <span className="font-serif italic text-[0.72em] leading-none">Canva</span>
        </div>
      );
    case 'runway':
      return (
        <div
          className={`${dims} inline-flex items-center justify-center bg-slate-950 dark:bg-black text-white border border-slate-800 shrink-0`}
        >
          <svg viewBox="0 0 32 32" className="w-[56%] h-[56%]" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 25V7h9.5a5 5 0 010 10H8" />
            <path d="M16 17l7.5 8" />
            <path d="M23.5 11v14" opacity="0.65" />
          </svg>
        </div>
      );
    case 'leonardo-ai':
      return (
        <div
          className={`${dims} inline-flex items-center justify-center bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600 text-white font-extrabold shrink-0`}
        >
          <span className="text-[1.25em] leading-none">L</span>
        </div>
      );
    case 'grammarly':
      return (
        <div
          className={`${dims} inline-flex items-center justify-center bg-emerald-600 text-white shrink-0`}
        >
          <svg viewBox="0 0 32 32" className="w-[58%] h-[58%]" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
            <path d="M23.5 12.2a9 9 0 10-.1 8.5V16h-6.2" />
          </svg>
        </div>
      );
    case 'elevenlabs':
      return (
        <div
          className={`${dims} inline-flex items-center justify-center bg-slate-900 dark:bg-black text-white border border-slate-800 shrink-0`}
        >
          <svg viewBox="0 0 32 32" className="w-[54%] h-[54%]" fill="currentColor">
            <rect x="8.5" y="7" width="4.5" height="18" rx="1" />
            <rect x="19" y="7" width="4.5" height="18" rx="1" />
          </svg>
        </div>
      );
    case 'notion-ai':
      return (
        <div
          className={`${dims} inline-flex items-center justify-center bg-white dark:bg-slate-800 border-2 border-slate-900 dark:border-slate-200 text-slate-900 dark:text-white font-serif font-bold shrink-0`}
        >
          <span className="text-[1.2em] leading-none">N</span>
        </div>
      );
    case 'capcut':
      return (
        <div
          className={`${dims} inline-flex items-center justify-center bg-slate-950 text-white border border-slate-800 shrink-0`}
        >
          <svg viewBox="0 0 32 32" className="w-[62%] h-[62%]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 10l20 12" />
            <path d="M26 10L6 22" />
            <path d="M6 10h6m14 0h-6M6 22h6m14 0h-6" />
          </svg>
        </div>
      );
    case 'pictory':
      return (
        <div
          className={`${dims} inline-flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-600 text-white shrink-0`}
        >
          <svg viewBox="0 0 32 32" className="w-[58%] h-[58%]" fill="currentColor">
            <path d="M9 7.5A1.5 1.5 0 0111.2 6.2l13.2 8.5a1.5 1.5 0 010 2.6l-13.2 8.5A1.5 1.5 0 019 24.5v-17z" />
          </svg>
        </div>
      );
    case 'logoai':
      return (
        <div
          className={`${dims} inline-flex items-center justify-center bg-gradient-to-br from-rose-500 to-orange-500 text-white shrink-0`}
        >
          <svg viewBox="0 0 32 32" className="w-[58%] h-[58%]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round">
            <polygon points="16,5 27,25 5,25" />
            <circle cx="16" cy="19" r="2.6" fill="currentColor" stroke="none" />
          </svg>
        </div>
      );
    case 'remove-bg':
      return (
        <div
          className={`${dims} inline-flex items-center justify-center bg-gradient-to-br from-sky-500 to-blue-600 text-white shrink-0`}
        >
          <svg viewBox="0 0 32 32" className="w-[62%] h-[62%]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 12l10-5 10 5-10 5-10-5z" fill="currentColor" fillOpacity="0.3" />
            <path d="M6 17.5l10 5 10-5" />
            <path d="M6 22.5l10 5 10-5" opacity="0.7" />
          </svg>
        </div>
      );
    case 'perplexity':
    default:
      return (
        <div
          className={`${dims} inline-flex items-center justify-center bg-teal-600 text-white shrink-0`}
        >
          <svg viewBox="0 0 32 32" className="w-[60%] h-[60%]" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 5v22" />
            <path d="M8 9l8 6 8-6" />
            <path d="M8 23l8-6 8 6" />
            <path d="M6 14h20" />
            <path d="M8 9v14m16-14v14" />
          </svg>
        </div>
      );
  }
}
