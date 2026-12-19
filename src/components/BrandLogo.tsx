interface BrandLogoProps {
  compact?: boolean;
}

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#3B82F6] via-[#2563EB] to-[#1D4ED8] shadow-sm shadow-blue-600/30">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 3.5L13.9 9.1L19.5 11L13.9 12.9L12 18.5L10.1 12.9L4.5 11L10.1 9.1L12 3.5Z"
            fill="#FFFFFF"
          />
          <circle cx="18.2" cy="5.8" r="1.4" fill="#BFDBFE" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-extrabold tracking-tight text-slate-900 dark:text-white ${compact ? 'text-[17px]' : 'text-[19px]'}`}>
          BestFree<span className="text-[#2563EB] dark:text-blue-400">AITools</span>
        </span>
        {!compact && (
          <span className="mt-0.5 text-[10px] font-medium tracking-wide text-slate-400 dark:text-slate-500 text-right">
            .online
          </span>
        )}
      </span>
    </span>
  );
}
