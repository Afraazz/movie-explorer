
import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { FavoritesContext } from '../context/FavoritesContext'
import MovieCard from '../components/MovieCard'

function Favorites() {
  const { favorites } = useContext(FavoritesContext)

  return (
    <div className="min-h-screen bg-black px-6 py-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">
          My Favourites ❤️
        </h1>

        <Link
          to="/"
          className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
        >
          Back to Home
        </Link>
      </div>

      {favorites.length === 0 ? (
        <p className="text-zinc-400">
          You haven't added any favourite movies yet.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {favorites.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Favorites
