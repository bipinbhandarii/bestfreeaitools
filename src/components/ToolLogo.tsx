interface ToolLogoProps {
  slug: string;
  name: string;
  size?: 'sm' | 'md' | 'lg';
}

const sizeClasses = {
  sm: 'h-10 w-10 rounded-xl text-sm',
  md: 'h-14 w-14 rounded-2xl text-xl',
  lg: 'h-20 w-20 rounded-2xl text-3xl',
};

export function ToolLogo({ slug, name, size = 'md' }: ToolLogoProps) {
  const box = sizeClasses[size];

  switch (slug) {
    case 'chatgpt':
      return (
        <div
          className={`${box} flex shrink-0 items-center justify-center border border-slate-200 bg-white text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 32 32" className="h-[62%] w-[62%]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 5.5c2.6 0 4.8 1.8 5.4 4.2 2.4.7 4.1 2.9 4.1 5.5 0 1.8-.8 3.4-2.1 4.5.1 2.6-1.4 5-3.9 5.9-1.1.4-2.3.4-3.5.1-2.6 0-4.8-1.8-5.4-4.2-2.4-.7-4.1-2.9-4.1-5.5 0-1.8.8-3.4 2.1-4.5-.1-2.6 1.4-5 3.9-5.9 1.1-.4 2.3-.4 3.5-.1Z" />
            <path d="M12.5 13.5l3.5-2 3.5 2v4l-3.5 2-3.5-2v-4Z" />
            <path d="M16 11.5V6.2M19.5 13.5l4.6-2.6M19.5 17.5l4.6 2.6M16 19.5v5.3M12.5 17.5l-4.6 2.6M12.5 13.5l-4.6-2.6" />
          </svg>
        </div>
      );
    case 'canva-ai':
      return (
        <div
          className={`${box} flex shrink-0 items-center justify-center bg-gradient-to-br from-[#00C4CC] via-[#0EA5E9] to-[#6366F1] font-bold italic tracking-tight text-white shadow-sm`}
          aria-hidden="true"
        >
          <span className={size === 'lg' ? 'text-[22px]' : size === 'sm' ? 'text-[11px]' : 'text-[15px]'}>
            Canva
          </span>
        </div>
      );
    case 'runway':
      return (
        <div
          className={`${box} flex shrink-0 items-center justify-center bg-slate-950 font-black tracking-tight text-white shadow-sm ring-1 ring-slate-800`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 32 32" className="h-[58%] w-[58%]" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 24V8h7.5a4.5 4.5 0 0 1 0 9H7m7 0l4.5 7M21.5 8c2.6 0 4.5 2.1 4.5 8s-1.9 8-4.5 8" />
          </svg>
        </div>
      );
    case 'leonardo-ai':
      return (
        <div
          className={`${box} flex shrink-0 items-center justify-center bg-gradient-to-br from-[#7C3AED] via-[#6D28D9] to-[#4F46E5] font-extrabold text-white shadow-sm`}
          aria-hidden="true"
        >
          <span className="leading-none">L</span>
        </div>
      );
    case 'grammarly':
      return (
        <div
          className={`${box} flex shrink-0 items-center justify-center bg-[#15C39A] font-bold text-white shadow-sm`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 32 32" className="h-[60%] w-[60%]" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M23.5 11.8A8.8 8.8 0 1 0 24.5 18H17" />
            <path d="M20.5 14.5L24.5 18l-3.8 3.5" />
          </svg>
        </div>
      );
    case 'elevenlabs':
      return (
        <div
          className={`${box} flex shrink-0 items-center justify-center border border-slate-200 bg-white text-slate-950 shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white`}
          aria-hidden="true"
        >
          <span className="flex items-center gap-[5px]">
            <span className={size === 'lg' ? 'h-9 w-2.5 rounded-xs bg-current' : size === 'sm' ? 'h-5 w-1.5 rounded-xs bg-current' : 'h-6 w-2 rounded-xs bg-current'} />
            <span className={size === 'lg' ? 'h-9 w-2.5 rounded-xs bg-current' : size === 'sm' ? 'h-5 w-1.5 rounded-xs bg-current' : 'h-6 w-2 rounded-xs bg-current'} />
          </span>
        </div>
      );
    case 'notion-ai':
      return (
        <div
          className={`${box} flex shrink-0 items-center justify-center border border-slate-200 bg-white text-slate-900 shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white`}
          aria-hidden="true"
        >
          <div className="flex h-[68%] w-[68%] items-center justify-center rounded-md border-[2.2px] border-current font-serif font-extrabold leading-none">
            N
          </div>
        </div>
      );
    case 'capcut':
      return (
        <div
          className={`${box} flex shrink-0 items-center justify-center border border-slate-200 bg-white text-slate-950 shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 32 32" className="h-[62%] w-[62%]" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 10h13l7 4M6 22h13l7-4M6 10l14 12M6 22L20 10" />
          </svg>
        </div>
      );
    case 'pictory':
      return (
        <div
          className={`${box} flex shrink-0 items-center justify-center bg-gradient-to-br from-[#2563EB] to-[#7C3AED] text-white shadow-sm`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 32 32" className="h-[58%] w-[58%]" fill="none">
            <rect x="6" y="7" width="20" height="18" rx="4" stroke="currentColor" strokeWidth="2.4" />
            <path d="M13.5 12.2l7 3.8-7 3.8v-7.6Z" fill="currentColor" />
          </svg>
        </div>
      );
    case 'logoai':
      return (
        <div
          className={`${box} flex shrink-0 items-center justify-center bg-gradient-to-br from-[#EC4899] via-[#F43F5E] to-[#FB7185] text-white shadow-sm`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 32 32" className="h-[58%] w-[58%]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 6l8.5 5v10L16 26l-8.5-5V11L16 6Z" />
            <circle cx="16" cy="16" r="3" fill="currentColor" stroke="none" />
          </svg>
        </div>
      );
    case 'remove-bg':
      return (
        <div
          className={`${box} flex shrink-0 items-center justify-center border border-slate-200 bg-slate-100 text-slate-800 shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 32 32" className="h-[66%] w-[66%]" fill="none">
            <rect x="5" y="5" width="22" height="22" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <path d="M16 6h10v10H16V6ZM6 16h10v10H6V16Z" fill="#CBD5E1" />
            <path d="M10 12.5L16 9l6 3.5L16 16l-6-3.5Z" fill="#2563EB" />
            <path d="M10 18.5L16 22l6-3.5" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      );
    case 'perplexity':
      return (
        <div
          className={`${box} flex shrink-0 items-center justify-center bg-[#0F766E] text-white shadow-sm`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 32 32" className="h-[60%] w-[60%]" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 5v22M9 11h14v10H9V11Z" />
            <path d="M9 11l7-5 7 5M9 21l7 5 7-5" />
          </svg>
        </div>
      );
    default:
      return (
        <div
          className={`${box} flex shrink-0 items-center justify-center bg-[#2563EB] font-bold text-white shadow-sm`}
          aria-hidden="true"
        >
          {name.slice(0, 2).toUpperCase()}
        </div>
      );
  }
}
