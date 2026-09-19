import React from 'react'
import { Link } from 'react-router-dom'
import Icon, { HeartFilledIcon } from './Icon'
import useFavorites from '../hooks/useFavorites'

export default function SpaceCard({ space }) {
  const { isFavorite, toggleFavorite } = useFavorites()
  const favorited = isFavorite(space.id)

  return (
    <Link
      to={`/space/${space.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl bg-surface shadow-sm ring-1 ring-border transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative h-48 w-full overflow-hidden">
        <img
          src={space.main_image}
          alt={space.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            toggleFavorite(space.id)
          }}
          aria-pressed={favorited}
          aria-label={favorited ? `Remove ${space.name} from favorites` : `Save ${space.name} to favorites`}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-terracotta-600 shadow-sm transition-transform hover:scale-110"
        >
          {favorited ? (
            <HeartFilledIcon className="h-5 w-5" />
          ) : (
            <Icon name="heart" className="h-5 w-5" strokeWidth={2} />
          )}
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="text-lg font-bold text-coffee-900">{space.name}</h3>

        <div className="flex items-center gap-1 text-sm text-coffee-500">
          <Icon name="mapPin" className="h-4 w-4 shrink-0" />
          {space.location}
        </div>

        <p className="line-clamp-2 flex-1 text-sm text-coffee-700">
          {space.description}
        </p>

        <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
          <div className="font-bold text-terracotta-600">
            ₱{space.price}
            <span className="ml-1 text-xs font-normal text-coffee-500">/ slot</span>
          </div>
          <span className="flex items-center gap-1 text-sm font-semibold text-coffee-900 transition-colors group-hover:text-terracotta-600">
            View details
            <Icon name="chevronRight" className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  )
}
