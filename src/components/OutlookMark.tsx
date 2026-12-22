import React from 'react';

interface OutlookMarkProps {
  size?: number;
  className?: string;
}

/**
 * The 2027 Outlook mark: one entity at the centre, six engines on the ring.
 * Used as this post's social/share icon and on the blog index card.
 */
export const OutlookMark: React.FC<OutlookMarkProps> = ({ size = 24, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
    focusable="false"
  >
    <path
      d="M12 2.5 20.23 7.25v9.5L12 21.5 3.77 16.75v-9.5L12 2.5Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M12 12 12 2.5M12 12l8.23-4.75M12 12l8.23 4.75M12 12v9.5M12 12l-8.23 4.75M12 12 3.77 7.25"
      stroke="currentColor"
      strokeWidth="1"
      opacity="0.55"
    />
    <circle cx="12" cy="12" r="2.3" fill="currentColor" />
    {[
      [12, 2.5],
      [20.23, 7.25],
      [20.23, 16.75],
      [12, 21.5],
      [3.77, 16.75],
      [3.77, 7.25],
    ].map(([cx, cy], i) => (
      <circle key={i} cx={cx} cy={cy} r="1.25" fill="currentColor" />
    ))}
  </svg>
);
