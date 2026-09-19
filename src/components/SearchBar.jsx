import React from 'react'
import Icon from './Icon'

export default function SearchBar({
  value,
  onChange,
  placeholder = 'Search by name or location',
}) {
  return (
    <div className="relative">
      <Icon
        name="search"
        className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-coffee-500"
      />
      <input
        type="search"
        aria-label="Search study spaces"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-full border border-transparent bg-white py-3 pl-12 pr-4 text-coffee-900 shadow-md transition focus:border-terracotta-600 focus:outline-none focus:ring-2 focus:ring-terracotta-600/30"
      />
    </div>
  )
}
