import React from 'react'
import { Link } from 'react-router-dom'

const VARIANTS = {
  primary:
    'bg-terracotta-600 text-white shadow-sm hover:bg-terracotta-700 focus-visible:outline-terracotta-700',
  outline:
    'border-2 border-terracotta-600 text-terracotta-600 hover:bg-terracotta-600 hover:text-white',
  ghost: 'text-coffee-700 hover:bg-cream-100',
}

const SIZES = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
}

// One shared button used everywhere (nav, cards, forms, CTAs). It renders a
// react-router <Link> when `to` is passed, a plain <a> when `href` is
// passed (external links, mailto), otherwise a plain <button>.
export default function Button({
  variant = 'primary',
  size = 'md',
  to,
  href,
  className = '',
  children,
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:pointer-events-none disabled:translate-y-0 ${VARIANTS[variant]} ${SIZES[size]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  )
}
