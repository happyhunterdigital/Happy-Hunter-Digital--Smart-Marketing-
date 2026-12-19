// src/components/HoverIgniteGrid.tsx
import React, { useCallback, useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface IgniteIcon {
  id: string;
  label: string;
  glyph: React.ReactNode;
}

const CYCLE_MS = 2500;

const ICONS: IgniteIcon[] = [
  {
    id: 'ai-search',
    label: 'AI Search',
    glyph: (
      <>
        <circle cx="11" cy="11" r="6.5" />
        <path d="m20 20-4.4-4.4" />
        <path d="M11 8.2l.7 1.9 1.9.7-1.9.7-.7 1.9-.7-1.9-1.9-.7 1.9-.7z" />
      </>
    ),
  },
  {
    id: 'whatsapp-flows',
    label: 'WhatsApp Flows',
    glyph: (
      <>
        <path d="M20.5 11.6a8.4 8.4 0 0 1-12.4 7.4L3.5 20.5l1.5-4.6a8.4 8.4 0 1 1 15.5-4.3z" />
        <path d="M8.5 9.6h7" />
        <path d="M8.5 13.2h4.5" />
      </>
    ),
  },
  {
    id: 'local-maps',
    label: 'Local Maps',
    glyph: (
      <>
        <path d="M12 21c3.9-3.4 6.5-6.6 6.5-10a6.5 6.5 0 0 0-13 0c0 3.4 2.6 6.6 6.5 10z" />
        <circle cx="12" cy="10.7" r="2.4" />
      </>
    ),
  },
  {
    id: 'ai-chatbots',
    label: 'AI Chatbots',
    glyph: (
      <>
        <rect x="4.5" y="8.5" width="15" height="10" rx="3" />
        <path d="M12 8.5v-3" />
        <circle cx="12" cy="4.2" r="1.2" />
        <circle cx="9.2" cy="13.2" r="0.9" fill="currentColor" stroke="none" />
        <circle cx="14.8" cy="13.2" r="0.9" fill="currentColor" stroke="none" />
        <path d="M9.5 16h5" />
      </>
    ),
  },
  {
    id: 'web-development',
    label: 'Web Development',
    glyph: (
      <>
        <path d="m8.5 8-4 4 4 4" />
        <path d="m15.5 8 4 4-4 4" />
        <path d="m13.4 5.5-2.8 13" />
      </>
    ),
  },
  {
    id: 'bookings',
    label: 'Bookings',
    glyph: (
      <>
        <rect x="4" y="5.5" width="16" height="14.5" rx="2.5" />
        <path d="M4 10h16" />
        <path d="M8.5 3.5v4" />
        <path d="M15.5 3.5v4" />
        <path d="m9.2 14.7 2 2 3.8-3.9" />
      </>
    ),
  },
];

interface HoverIgniteGridProps {
  className?: string;
}

/**
 * Hover-to-Ignite grid: six neon service icons that idle at 35% opacity,
 * auto-cycle every 2.5s, and ignite on hover, tap or keyboard focus.
 */
export const HoverIgniteGrid: React.FC<HoverIgniteGridProps> = ({ className = '' }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % ICONS.length);
    }, CYCLE_MS);
    return () => window.clearInterval(intervalId);
  }, [isPaused, prefersReducedMotion]);

  const ignite = useCallback((index: number) => {
    setActiveIndex(index);
    setIsPaused(true);
  }, []);

  const release = useCallback(() => setIsPaused(false), []);

  return (
    <div
      className={`rounded-2xl border border-line/80 bg-graphite/70 p-4 backdrop-blur-sm sm:p-5 ${className}`}
    >
      <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-ash">
        What we switch on
      </p>
      <ul className="grid grid-cols-2 gap-x-2 gap-y-3 sm:grid-cols-3" aria-label="Our services">
        {ICONS.map((icon, index) => {
          const isActive = index === activeIndex;
          return (
            <li key={icon.id} className="flex min-w-0 flex-col items-center">
              <button
                type="button"
                aria-label={icon.label}
                aria-pressed={isActive}
                onMouseEnter={() => ignite(index)}
                onMouseLeave={release}
                onFocus={() => ignite(index)}
                onBlur={release}
                onClick={() => ignite(index)}
                className={`flex h-14 w-14 items-center justify-center rounded-xl border transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal/60 focus-visible:ring-offset-2 focus-visible:ring-offset-ink sm:h-16 sm:w-16 ${
                  isActive
                    ? 'border-signal/80 bg-signal/10 text-signal opacity-100'
                    : 'border-signal/20 bg-white/[0.02] text-paper opacity-[0.35] hover:opacity-100'
                }`}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className={`h-6 w-6 transition-all duration-500 sm:h-7 sm:w-7 ${
                    isActive ? 'drop-shadow-glow' : ''
                  }`}
                >
                  {icon.glyph}
                </svg>
              </button>
              <span
                aria-hidden="true"
                className={`mt-2 max-w-full truncate rounded-full border px-2 py-0.5 text-[10px] font-medium leading-4 transition-all duration-300 sm:text-[11px] ${
                  isActive
                    ? 'translate-y-0 border-signal/40 bg-signal/10 text-signal opacity-100'
                    : 'translate-y-1 border-transparent text-ash opacity-0'
                }`}
              >
                {icon.label}
              </span>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-center text-[10px] uppercase tracking-[0.18em] text-ash/70">
        Hover · Tap · Auto-cycles
      </p>
    </div>
  );
};
