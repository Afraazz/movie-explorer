
import { createContext, useEffect, useState } from 'react'

export const FavoritesContext = createContext()

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem('favorites')
    return savedFavorites ? JSON.parse(savedFavorites) : []
  })

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  function addFavorite(movie) {
    setFavorites((previousFavorites) => {
      const alreadyAdded = previousFavorites.some(
        (item) => item.id === movie.id
      )

      if (alreadyAdded) {
        return previousFavorites
      }

      return [...previousFavorites, movie]
    })
  }

  function removeFavorite(movieId) {
    setFavorites((previousFavorites) =>
      previousFavorites.filter((movie) => movie.id !== movieId)
    )
  }

  return (
    <FavoritesContext.Provider
      value={{ favorites, addFavorite, removeFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  )
}
