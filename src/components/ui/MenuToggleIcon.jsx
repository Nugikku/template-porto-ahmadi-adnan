'use client';

import { cn } from '@/lib/utils';

export function MenuToggleIcon({ open, className, duration = 300 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn('transition-transform ease-out', className)}
      style={{ transitionDuration: `${duration}ms` }}
    >
      <path
        d={open ? 'M6 6L18 18' : 'M4 7H20'}
        className="transition-all"
        style={{ transitionDuration: `${duration}ms` }}
      />
      <path
        d="M4 12H20"
        className={cn('transition-opacity', open ? 'opacity-0' : 'opacity-100')}
        style={{ transitionDuration: `${duration}ms` }}
      />
      <path
        d={open ? 'M6 18L18 6' : 'M4 17H20'}
        className="transition-all"
        style={{ transitionDuration: `${duration}ms` }}
      />
    </svg>
  );
}
