
import MovieCard from './MovieCard'

function MovieRow({ title, movies }) {
  return (
    <section className="mb-10">
      <h2 className="mb-5 text-2xl font-bold text-white">
        {title}
      </h2>

      <div className="flex gap-5 overflow-x-auto pb-4">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="w-40 flex-shrink-0 sm:w-48"
          >
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </section>
  )
}

export default MovieRow
