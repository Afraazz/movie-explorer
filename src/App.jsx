
import { useEffect, useState } from 'react'
import { fetchFromTMDB } from './services/tmdb'
import MovieRow from './components/MovieRow'

function App() {
  const [trendingMovies, setTrendingMovies] = useState([])
  const [popularMovies, setPopularMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function getMovies() {
      try {
        const [trending, popular] = await Promise.all([
          fetchFromTMDB('/trending/movie/day'),
          fetchFromTMDB('/movie/popular'),
        ])

        setTrendingMovies(trending.results)
        setPopularMovies(popular.results)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    getMovies()
  }, [])

  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-8 text-white md:px-8">
      <h1 className="mb-10 text-3xl font-bold">
        Movie Explorer
      </h1>

      {loading && <p>Loading movies...</p>}

      {error && <p className="text-red-400">{error}</p>}

      {!loading && !error && (
        <>
          <MovieRow
            title="Trending Movies"
            movies={trendingMovies}
          />

          <MovieRow
            title="Popular Movies"
            movies={popularMovies}
          />
        </>
      )}
    </main>
  )
}

export default App
