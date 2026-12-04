
import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { FavoritesContext } from '../context/FavoritesContext'

function MovieCard({ movie }) {
  const imageBaseUrl = 'https://image.tmdb.org/t/p/w500'

  const { favorites, addFavorite, removeFavorite } =
    useContext(FavoritesContext)

  const isFavorite = favorites.some(
    (item) => item.id === movie.id
  )

  function handleFavorite() {
    if (isFavorite) {
      removeFavorite(movie.id)
    } else {
      addFavorite(movie)
    }
  }

  return (
    <div className="relative overflow-hidden rounded-xl bg-zinc-900 transition duration-300 hover:scale-105">
      <button
        onClick={handleFavorite}
        className="absolute right-3 top-3 z-10 rounded-full bg-black/70 px-3 py-2 text-lg text-white hover:bg-black"
        aria-label={isFavorite ? 'Remove from favourites' : 'Add to favourites'}
      >
        {isFavorite ? '❤️' : '🤍'}
      </button>

      <Link to={`/movie/${movie.id}`}>
        {movie.poster_path ? (
          <img
            src={`${imageBaseUrl}${movie.poster_path}`}
            alt={movie.title}
            className="h-72 w-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex h-72 items-center justify-center bg-zinc-800 text-zinc-400">
            No Poster Available
          </div>
        )}

        <div className="p-3">
          <h2 className="truncate font-semibold text-white">
            {movie.title}
          </h2>

          <p className="mt-2 text-sm text-zinc-400">
            ⭐ {movie.vote_average?.toFixed(1)} / 10
          </p>
        </div>
      </Link>
    </div>
  )
}

export default MovieCard
