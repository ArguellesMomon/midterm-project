import React from 'react'
import Icon from './Icon'

// Built on the native <details>/<summary> elements — free keyboard support
// and no extra state to manage. The chevron points right when collapsed and
// rotates down when open via the `group-open:` variant.
export default function Collapsible({ title, badge, children, defaultOpen = false }) {
  return (
    <details className="group" open={defaultOpen}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 py-2 marker:content-none [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-2 font-display text-xl font-semibold text-coffee-900 sm:text-2xl">
          {title}
          {badge}
        </span>
        <Icon
          name="chevronRight"
          className="h-5 w-5 shrink-0 text-coffee-500 transition-transform duration-200 group-open:rotate-90"
        />
      </summary>
      <div className="pt-4">{children}</div>
    </details>
  )
}
