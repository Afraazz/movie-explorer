
import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { fetchFromTMDB } from '../services/tmdb'

function MovieDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [movie, setMovie] = useState(null)
  const [cast, setCast] = useState([])
  const [trailer, setTrailer] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function getMovieDetails() {
      try {
        const data = await fetchFromTMDB(`/movie/${id}`)
        setMovie(data)
      } catch (err) {
        setError('Unable to load movie details.')
      } finally {
        setLoading(false)
      }
    }

    getMovieDetails()
  }, [id])

  useEffect(() => {
    async function getMovieCast() {
      try {
        const data = await fetchFromTMDB(`/movie/${id}/credits`)
        setCast(data.cast.slice(0, 8))
      } catch (err) {
        console.log('Unable to load movie cast.')
      }
    }

    getMovieCast()
  }, [id])

  useEffect(() => {
    async function getMovieTrailer() {
      try {
        const data = await fetchFromTMDB(`/movie/${id}/videos`)

        const officialTrailer = data.results.find(
          (video) =>
            video.site === 'YouTube' &&
            video.type === 'Trailer' &&
            video.official
        )

        setTrailer(officialTrailer || null)
      } catch (err) {
        console.log('Unable to load movie trailer.')
      }
    }

    getMovieTrailer()
  }, [id])

  if (loading) {
    return <p className="p-6 text-white">Loading movie details...</p>
  }

  if (error) {
    return <p className="p-6 text-red-400">{error}</p>
  }

  if (!movie) {
    return <p className="p-6 text-white">Movie not found.</p>
  }

  return (
    <main className="min-h-screen bg-zinc-950 p-6 text-white">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 rounded-lg bg-zinc-800 px-4 py-2 hover:bg-zinc-700"
      >
        ← Back
      </button>

      <div className="flex flex-col gap-6 md:flex-row">
        {movie.poster_path && (
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="w-full max-w-xs rounded-xl"
          />
        )}

        <div>
          <h1 className="text-3xl font-bold">
            {movie.title}
          </h1>

          <p className="mt-4 text-zinc-400">
            ⭐ {movie.vote_average?.toFixed(1)} / 10
          </p>

          <p className="mt-4 leading-7 text-zinc-300">
            {movie.overview}
          </p>
        </div>
      </div>

      <section className="mt-10">
        <h2 className="mb-5 text-2xl font-bold">
          Cast
        </h2>

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
          {cast.map((actor) => (
            <div key={actor.id} className="rounded-lg bg-zinc-900 p-3">
              {actor.profile_path ? (
                <img
                  src={`https://image.tmdb.org/t/p/w200${actor.profile_path}`}
                  alt={actor.name}
                  className="mb-3 w-full rounded-lg"
                />
              ) : (
                <div className="mb-3 flex h-40 items-center justify-center rounded-lg bg-zinc-800 text-sm text-zinc-400">
                  No Image
                </div>
              )}

              <h3 className="font-semibold">{actor.name}</h3>

              <p className="mt-1 text-sm text-zinc-400">
                {actor.character}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="mb-5 text-2xl font-bold">
          Official Trailer
        </h2>

        {trailer ? (
          <div className="aspect-video max-w-3xl">
            <iframe
              src={`https://www.youtube.com/embed/${trailer.key}`}
              title={`${movie.title} Official Trailer`}
              className="h-full w-full rounded-xl"
              allowFullScreen
            />
          </div>
        ) : (
          <p className="text-zinc-400">
            No official trailer available.
          </p>
        )}
      </section>
    </main>
  )
}

export default MovieDetails
