import React from 'react'
import Icon from './Icon'

export default function EmptyState({ icon = 'search', title, message, action }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-coffee-500/30 bg-surface/60 px-6 py-16 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cream-100 text-coffee-500">
        <Icon name={icon} className="h-6 w-6" />
      </div>
      <h3 className="text-lg font-semibold text-coffee-900">{title}</h3>
      {message && <p className="max-w-sm text-sm text-coffee-500">{message}</p>}
      {action}
    </div>
  )
}
