import { useContext } from 'react'
import FavoritesContext from '../contexts/favorites-context'

export default function useFavorites() {
  return useContext(FavoritesContext)
}
