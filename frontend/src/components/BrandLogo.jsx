import React, { useId } from 'react';

const SIZE_MAP = {
  xs: {
    box: 'w-5 h-5 rounded-[6px]',
    text: 'text-xs',
    gap: 'gap-2',
  },
  sm: {
    box: 'w-6 h-6 rounded-[7px]',
    text: 'text-[15px]',
    gap: 'gap-2',
  },
  md: {
    box: 'w-7 h-7 rounded-lg',
    text: 'text-[16px]',
    gap: 'gap-2',
  },
  lg: {
    box: 'w-9 h-9 rounded-[10px]',
    text: 'text-lg',
    gap: 'gap-2.5',
  },
  xl: {
    box: 'w-14 h-14 rounded-2xl',
    text: 'text-2xl sm:text-3xl',
    gap: 'gap-3.5',
  },
};

export const BrandMark = ({ className = 'w-7 h-7 rounded-lg' }) => {
  const uid = useId().replace(/:/g, '');
  const tileId = `${uid}-tile`;
  const sheenId = `${uid}-sheen`;
  const bowlId = `${uid}-bowl`;
  const stemId = `${uid}-stem`;

  return (
    <div
      className={`${className} relative overflow-hidden shrink-0 shadow-[0_2px_10px_rgba(0,0,0,0.45)]`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" fill="none" className="w-full h-full block">
        <defs>
          <linearGradient id={tileId} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#111827" />
            <stop offset="55%" stopColor="#0B1120" />
            <stop offset="100%" stopColor="#070A12" />
          </linearGradient>
          <linearGradient id={sheenId} x1="32" y1="0" x2="32" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={bowlId} x1="20" y1="14" x2="48" y2="39" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6366F1" />
            <stop offset="55%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#22D3EE" />
          </linearGradient>
          <linearGradient id={stemId} x1="17" y1="50" x2="38" y2="14" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4F46E5" />
            <stop offset="48%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#22D3EE" />
          </linearGradient>
        </defs>

        <rect width="64" height="64" rx="16" fill={`url(#${tileId})`} />
        <rect
          x="1"
          y="1"
          width="62"
          height="62"
          rx="15"
          stroke="white"
          strokeOpacity="0.12"
          strokeWidth="2"
        />
        <path
          d="M16 1.5H48C56.01 1.5 62.5 7.99 62.5 16V24H1.5V16C1.5 7.99 7.99 1.5 16 1.5Z"
          fill={`url(#${sheenId})`}
        />

        {/* Back layered ribbon: lower arch / bowl */}
        <path
          d="M27 32.5H36.2C40.15 32.5 43.25 29.75 43.25 26C43.25 22.25 40.15 19.5 36.2 19.5H27"
          stroke={`url(#${bowlId})`}
          strokeWidth="8.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.92"
        />

        {/* Soft depth shadow where front ribbon overlaps */}
        <path
          d="M23.5 19.5V39"
          stroke="#070A12"
          strokeWidth="10.5"
          strokeLinecap="round"
          opacity="0.45"
        />

        {/* Front layered ribbon: stem sweeping into top bar */}
        <path
          d="M21 48.5V20C21 16.96 23.46 14.5 26.5 14.5H36.5"
          stroke={`url(#${stemId})`}
          strokeWidth="8.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Specular highlight */}
        <path
          d="M21 42V20C21 16.96 23.46 14.5 26.5 14.5H35.5"
          stroke="#FFFFFF"
          strokeOpacity="0.28"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

const BrandLogo = ({
  size = 'md',
  showSubtitle = false,
  subtitle = 'Placement OS',
  stacked = false,
  className = '',
}) => {
  const s = SIZE_MAP[size] || SIZE_MAP.md;

  return (
    <div
      className={`inline-flex ${stacked ? 'flex-col items-center text-center' : 'items-center'} ${s.gap} select-none ${className}`}
    >
      <BrandMark className={s.box} />
      <div className={stacked ? 'text-center' : 'leading-none'}>
        <span className={`${s.text} font-semibold tracking-[-0.03em] text-zinc-50 block`}>
          PrepNex
        </span>
        {showSubtitle && (
          <p className="text-[11px] text-zinc-500 mt-1 font-normal tracking-normal">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};

export default BrandLogo;
