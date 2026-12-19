import type { Article } from '../types/directory';

interface ArticleCoverProps {
  variant: Article['coverVariant'];
  className?: string;
}

export function ArticleCover({ variant, className = 'aspect-[16/10] w-full' }: ArticleCoverProps) {
  switch (variant) {
    case 'students':
      return (
        <div className={`${className} overflow-hidden bg-gradient-to-br from-[#DBEAFE] via-[#EFF6FF] to-[#93C5FD]/60`}>
          <svg viewBox="0 0 360 225" className="h-full w-full" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
            <rect width="360" height="225" fill="url(#artStudentsBg)" />
            <defs>
              <linearGradient id="artStudentsBg" x1="0" y1="0" x2="360" y2="225" gradientUnits="userSpaceOnUse">
                <stop stopColor="#E0EEFF" />
                <stop offset="1" stopColor="#BFDBFE" />
              </linearGradient>
              <linearGradient id="laptopBlue" x1="70" y1="68" x2="210" y2="165" gradientUnits="userSpaceOnUse">
                <stop stopColor="#3B82F6" />
                <stop offset="1" stopColor="#1E3A8A" />
              </linearGradient>
            </defs>
            <circle cx="52" cy="48" r="32" fill="#FFFFFF" fillOpacity="0.55" />
            <circle cx="310" cy="40" r="24" fill="#FFFFFF" fillOpacity="0.45" />
            <rect x="0" y="168" width="360" height="57" fill="#93C5FD" fillOpacity="0.45" />
            {/* Laptop */}
            <rect x="64" y="72" width="146" height="92" rx="10" fill="url(#laptopBlue)" stroke="#FFFFFF" strokeWidth="4" />
            <path d="M137 94l4.5 12.5L154 111l-12.5 4.5L137 128l-4.5-12.5L120 111l12.5-4.5L137 94Z" fill="#FFFFFF" />
            <path d="M44 166h186l12 12H32l12-12Z" fill="#FFFFFF" />
            <rect x="116" y="169" width="42" height="4" rx="2" fill="#CBD5E1" />
            {/* Friendly study robot */}
            <rect x="234" y="88" width="66" height="48" rx="22" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="3" />
            <rect x="246" y="99" width="42" height="24" rx="11" fill="#0F172A" />
            <circle cx="258" cy="111" r="4" fill="#60A5FA" />
            <circle cx="276" cy="111" r="4" fill="#60A5FA" />
            <rect x="264" y="73" width="6" height="16" rx="3" fill="#2563EB" />
            <circle cx="267" cy="70" r="6" fill="#3B82F6" />
            <rect x="244" y="138" width="46" height="36" rx="16" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="3" />
            <circle cx="267" cy="154" r="7" fill="#2563EB" />
            {/* Sparkles */}
            <path d="M214 58l2.5 6.5 6.5 2.5-6.5 2.5-2.5 6.5-2.5-6.5-6.5-2.5 6.5-2.5 2.5-6.5Z" fill="#2563EB" />
          </svg>
        </div>
      );
    case 'video':
      return (
        <div className={`${className} overflow-hidden bg-[#0F172A]`}>
          <svg viewBox="0 0 360 225" className="h-full w-full" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
            <rect width="360" height="225" fill="url(#artVideoBg)" />
            <defs>
              <linearGradient id="artVideoBg" x1="0" y1="0" x2="360" y2="225" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0F172A" />
                <stop offset="1" stopColor="#1E1B4B" />
              </linearGradient>
              <linearGradient id="playGrad" x1="150" y1="54" x2="210" y2="114" gradientUnits="userSpaceOnUse">
                <stop stopColor="#38BDF8" />
                <stop offset="0.5" stopColor="#6366F1" />
                <stop offset="1" stopColor="#EC4899" />
              </linearGradient>
            </defs>
            {/* Video window */}
            <rect x="28" y="24" width="304" height="177" rx="14" fill="#1E293B" stroke="#334155" strokeWidth="2" />
            <rect x="44" y="40" width="272" height="92" rx="10" fill="#0B1120" />
            {/* Center glowing play button */}
            <circle cx="180" cy="86" r="30" fill="url(#playGrad)" fillOpacity="0.95" />
            <path d="M172 72l22 14-22 14V72Z" fill="#FFFFFF" />
            {/* Side glow rings */}
            <circle cx="102" cy="86" r="18" fill="#3B82F6" fillOpacity="0.22" />
            <circle cx="258" cy="86" r="22" fill="#8B5CF6" fillOpacity="0.2" />
            {/* Timeline tracks */}
            <rect x="44" y="148" width="90" height="12" rx="4" fill="#3B82F6" />
            <rect x="142" y="148" width="110" height="12" rx="4" fill="#8B5CF6" />
            <rect x="260" y="148" width="56" height="12" rx="4" fill="#0EA5E9" />
            <rect x="44" y="168" width="150" height="12" rx="4" fill="#10B981" fillOpacity="0.8" />
            <rect x="202" y="168" width="114" height="12" rx="4" fill="#F59E0B" fillOpacity="0.85" />
            {/* Playhead */}
            <line x1="168" y1="138" x2="168" y2="188" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="168" cy="138" r="4" fill="#FFFFFF" />
          </svg>
        </div>
      );
    case 'photo':
      return (
        <div className={`${className} overflow-hidden bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE]`}>
          <svg viewBox="0 0 360 225" className="h-full w-full" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
            <rect width="360" height="225" fill="#EEF2FF" />
            <rect x="28" y="28" width="222" height="169" rx="14" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
            {/* Mountain landscape inside card */}
            <clipPath id="photoFrame">
              <rect x="40" y="40" width="198" height="124" rx="10" />
            </clipPath>
            <g clipPath="url(#photoFrame)">
              <rect x="40" y="40" width="198" height="124" fill="url(#skyMountain)" />
              <defs>
                <linearGradient id="skyMountain" x1="40" y1="40" x2="238" y2="164" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#DBEAFE" />
                  <stop offset="0.6" stopColor="#FDE68A" />
                  <stop offset="1" stopColor="#BFDBFE" />
                </linearGradient>
              </defs>
              <circle cx="192" cy="70" r="16" fill="#FFFFFF" fillOpacity="0.9" />
              <path d="M40 164l48-54 36 32 40-44 74 66H40Z" fill="#3B82F6" fillOpacity="0.72" />
              <path d="M40 164l58-34 38 22 44-32 58 44H40Z" fill="#1E3A8A" fillOpacity="0.88" />
            </g>
            <rect x="40" y="175" width="90" height="8" rx="4" fill="#CBD5E1" />
            {/* Floating sparkle AI card */}
            <rect x="224" y="64" width="108" height="114" rx="14" fill="#FFFFFF" stroke="#DBEAFE" strokeWidth="2" />
            <rect x="242" y="84" width="72" height="58" rx="12" fill="url(#aiPhotoBtn)" />
            <defs>
              <linearGradient id="aiPhotoBtn" x1="242" y1="84" x2="314" y2="142" gradientUnits="userSpaceOnUse">
                <stop stopColor="#3B82F6" />
                <stop offset="1" stopColor="#6366F1" />
              </linearGradient>
            </defs>
            <path d="M278 96l3.5 9.5 9.5 3.5-9.5 3.5-3.5 9.5-3.5-9.5-9.5-3.5 9.5-3.5 3.5-9.5Z" fill="#FFFFFF" />
            <rect x="248" y="154" width="60" height="7" rx="3.5" fill="#93C5FD" />
          </svg>
        </div>
      );
    case 'writing':
      return (
        <div className={`${className} overflow-hidden bg-gradient-to-br from-[#FEF3C7] via-[#FFFBEB] to-[#DBEAFE]`}>
          <svg viewBox="0 0 360 225" className="h-full w-full" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
            <rect width="360" height="225" fill="#FFFBEB" />
            <circle cx="300" cy="48" r="46" fill="#FDE68A" fillOpacity="0.55" />
            <circle cx="62" cy="184" r="52" fill="#BFDBFE" fillOpacity="0.45" />
            <rect x="54" y="34" width="252" height="158" rx="16" fill="#FFFFFF" stroke="#FDE68A" strokeWidth="2" />
            <rect x="78" y="60" width="96" height="14" rx="7" fill="#1E293B" />
            <rect x="78" y="88" width="202" height="9" rx="4.5" fill="#CBD5E1" />
            <rect x="78" y="106" width="184" height="9" rx="4.5" fill="#CBD5E1" />
            <rect x="78" y="124" width="138" height="9" rx="4.5" fill="#2563EB" fillOpacity="0.7" />
            <rect x="78" y="148" width="110" height="22" rx="11" fill="#DCFCE7" />
            <circle cx="94" cy="159" r="5" fill="#16A34A" />
            <rect x="106" y="156" width="68" height="6" rx="3" fill="#15803D" />
          </svg>
        </div>
      );
    case 'voice':
      return (
        <div className={`${className} overflow-hidden bg-gradient-to-br from-[#EDE9FE] via-[#EEF2FF] to-[#DBEAFE]`}>
          <svg viewBox="0 0 360 225" className="h-full w-full" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
            <rect width="360" height="225" fill="#EEF2FF" />
            <rect x="34" y="42" width="292" height="141" rx="20" fill="#FFFFFF" stroke="#C7D2FE" strokeWidth="2" />
            <circle cx="106" cy="112" r="36" fill="#4F46E5" />
            <rect x="97" y="92" width="18" height="28" rx="9" fill="#FFFFFF" />
            <path d="M90 112a16 16 0 0 0 32 0M106 128v9" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
            {[28, 52, 36, 72, 48, 82, 58, 34, 62, 40, 26].map((h, i) => (
              <rect
                key={i}
                x={166 + i * 13}
                y={112 - h / 2}
                width="7"
                height={h}
                rx="3.5"
                fill={i % 2 === 0 ? '#2563EB' : '#6366F1'}
                fillOpacity={0.85}
              />
            ))}
          </svg>
        </div>
      );
    case 'logo':
      return (
        <div className={`${className} overflow-hidden bg-gradient-to-br from-[#FFE4E6] via-[#FFF1F2] to-[#DBEAFE]`}>
          <svg viewBox="0 0 360 225" className="h-full w-full" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
            <rect width="360" height="225" fill="#FFF1F2" />
            <rect x="44" y="34" width="124" height="124" rx="24" fill="#FFFFFF" stroke="#FECDD3" strokeWidth="2" />
            <circle cx="106" cy="96" r="34" fill="url(#logoGradA)" />
            <defs>
              <linearGradient id="logoGradA" x1="72" y1="62" x2="140" y2="130" gradientUnits="userSpaceOnUse">
                <stop stopColor="#EC4899" />
                <stop offset="1" stopColor="#2563EB" />
              </linearGradient>
            </defs>
            <path d="M106 74l18 22-18 22-18-22 18-22Z" fill="#FFFFFF" />
            {/* Swatch cards */}
            <rect x="194" y="42" width="122" height="58" rx="14" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
            <circle cx="222" cy="71" r="14" fill="#2563EB" />
            <circle cx="254" cy="71" r="14" fill="#EC4899" />
            <circle cx="286" cy="71" r="14" fill="#10B981" />
            <rect x="194" y="114" width="122" height="68" rx="14" fill="#0F172A" />
            <rect x="218" y="138" width="74" height="10" rx="5" fill="#FFFFFF" />
            <rect x="218" y="156" width="46" height="6" rx="3" fill="#60A5FA" />
          </svg>
        </div>
      );
  }
}
