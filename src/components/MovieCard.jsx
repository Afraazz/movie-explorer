
import { Link } from 'react-router-dom'

function MovieCard({ movie }) {
  const imageBaseUrl = 'https://image.tmdb.org/t/p/w500'

  return (
    <Link to={`/movie/${movie.id}`}>
      <div className="group overflow-hidden rounded-xl bg-zinc-900 transition duration-300 hover:scale-105">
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
      </div>
    </Link>
  )
}

export default MovieCard
