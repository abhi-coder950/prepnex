import React from 'react';

const SIZE_MAP = {
  sm: {
    box: 'w-6 h-6 rounded-[6px]',
    svg: 'w-3.5 h-3.5',
    text: 'text-[15px]',
    gap: 'gap-2',
  },
  md: {
    box: 'w-7 h-7 rounded-[7px]',
    svg: 'w-4 h-4',
    text: 'text-[16px]',
    gap: 'gap-2',
  },
  lg: {
    box: 'w-8 h-8 rounded-lg',
    svg: 'w-[18px] h-[18px]',
    text: 'text-lg',
    gap: 'gap-2.5',
  },
  xl: {
    box: 'w-12 h-12 rounded-xl',
    svg: 'w-6 h-6',
    text: 'text-2xl sm:text-3xl',
    gap: 'gap-3',
  },
};

const PrepNexLogo = ({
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
      <div
        className={`${s.box} bg-zinc-50 text-zinc-950 flex items-center justify-center shrink-0`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={s.svg}
          aria-hidden="true"
        >
          <path
            d="M4.5 19.5V4.5H13.2C16.1 4.5 18 6.2 18 8.9C18 11.6 16.1 13.3 13.2 13.3H8.4V19.5H4.5ZM8.4 10.1H12.7C13.7 10.1 14.3 9.6 14.3 8.9C14.3 8.1 13.7 7.6 12.7 7.6H8.4V10.1Z"
            fill="currentColor"
          />
          <circle cx="18.2" cy="18" r="2.2" fill="#2563EB" />
        </svg>
      </div>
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

export default PrepNexLogo;
