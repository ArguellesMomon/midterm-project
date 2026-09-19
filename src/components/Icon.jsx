import React from 'react'

// A tiny set of inline SVG icons used across the app. Keeping these as one
// component avoids pulling in an icon library for a handful of glyphs.
const PATHS = {
  search: 'M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z',
  menu: 'M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5',
  close: 'M6 18L18 6M6 6l12 12',
  mapPin:
    'M15 10.5a3 3 0 11-6 0 3 3 0 016 0z M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z',
  clock: 'M12 6v6l4 2 M12 21a9 9 0 100-18 9 9 0 000 18z',
  check: 'M4.5 12.75l6 6 9-13.5',
  chevronRight: 'M8.25 4.5l7.5 7.5-7.5 7.5',
  image: 'M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3 4.5h18a.75.75 0 01.75.75v13.5a.75.75 0 01-.75.75H3a.75.75 0 01-.75-.75V5.25A.75.75 0 013 4.5zM9 9.75a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z',
  heart:
    'M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733C11.285 4.876 9.623 3.75 7.688 3.75 5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z',
  coffee:
    'M3 9h13.5v6a4.5 4.5 0 01-4.5 4.5H7.5A4.5 4.5 0 013 15V9z M16.5 10.5H18a2.25 2.25 0 010 4.5h-1.5 M6 3v2.25 M9.75 3v2.25 M13.5 3v2.25',
}

// Filled variant used when a heart icon needs a solid fill (favorited state)
export function HeartFilledIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733C11.285 4.876 9.623 3.75 7.688 3.75 5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
      />
    </svg>
  )
}

export default function Icon({ name, className = 'w-5 h-5', strokeWidth = 2 }) {
  const d = PATHS[name]
  if (!d) return null
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  )
}
