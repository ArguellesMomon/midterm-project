import React from 'react'

export default function SearchBar({
  value,
  onChange,
  placeholder = 'Search by name or location',
}) {
  return (
    <div style={{ marginBottom: 16, position: 'relative' }}>
      {/* 🔍 Inline SVG Search Icon */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="2"
        stroke="currentColor"
        style={{
          position: 'absolute',
          top: '50%',
          left: 14,
          transform: 'translateY(-50%)',
          width: 18,
          height: 18,
          color: '#888',
        }}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
        />
      </svg>

      <input
        aria-label="search"
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{
          width: '100%',
          padding: '12px 16px 12px 42px', // left space for icon
          borderRadius: '999px',
          border: '1px solid #ddd',
          fontSize: '1rem',
          backgroundColor: '#fff',
          color: '#111',
          boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
          transition: 'all 0.2s ease',
        }}
        onFocus={e => (e.target.style.boxShadow = '0 0 0 3px rgba(84,149,255,0.25)')}
        onBlur={e => (e.target.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)')}
      />
    </div>
  )
}
