import React from 'react'
import useLocalStorage from '../hooks/useLocalStorage'
import FavoritesContext from './favorites-context'

// Favorites are intentionally not tied to a logged-in user — like a guest
// wishlist, so people can save spaces to compare before they ever log in.
// This lives in one Provider at the app root so every component (card grid,
// detail page, filter chip) shares the same list instead of each holding
// its own out-of-sync copy.
export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useLocalStorage('ss_favorites', [])

  function isFavorite(spaceId) {
    return favorites.includes(spaceId)
  }

  function toggleFavorite(spaceId) {
    setFavorites((prev) =>
      prev.includes(spaceId) ? prev.filter((id) => id !== spaceId) : [...prev, spaceId]
    )
  }

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  )
}
