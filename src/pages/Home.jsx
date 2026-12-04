
import { useEffect, useState } from 'react'
import { fetchFromTMDB } from '../services/tmdb'
import MovieRow from '../components/MovieRow'
import SearchBar from '../components/SearchBar'
import useDebounce from '../hooks/useDebounce'

function Home() {
  const [trendingMovies, setTrendingMovies] = useState([])
  const [popularMovies, setPopularMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [search, setSearch] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [searchLoading, setSearchLoading] = useState(false)
  const [searchError, setSearchError] = useState('')

  const debouncedSearch = useDebounce(search, 500)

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

  useEffect(() => {
    async function searchMovies() {
      if (!debouncedSearch.trim()) {
        setSearchResults([])
        setSearchError('')
        return
      }

      try {
        setSearchLoading(true)
        setSearchError('')

        const data = await fetchFromTMDB(
          `/search/movie?query=${encodeURIComponent(debouncedSearch)}`
        )

        setSearchResults(data.results)
      } catch (err) {
        setSearchError('Unable to search movies. Please try again.')
      } finally {
        setSearchLoading(false)
      }
    }

    searchMovies()
  }, [debouncedSearch])

  return (
    <main className="min-h-screen bg-zinc-950 px-6 py-8 text-white md:px-8">
      <h1 className="mb-10 text-3xl font-bold">
        Movie Explorer
      </h1>

      <SearchBar search={search} setSearch={setSearch} />

      {loading && <p>Loading movies...</p>}

      {error && <p className="text-red-400">{error}</p>}

      {!loading && !error && (
        <>
          {search.trim() ? (
            <>
              {searchLoading && <p>Searching movies...</p>}

              {searchError && (
                <p className="text-red-400">{searchError}</p>
              )}

              {!searchLoading && !searchError && searchResults.length > 0 && (
                <MovieRow
                  title="Search Results"
                  movies={searchResults}
                />
              )}

              {!searchLoading && !searchError && searchResults.length === 0 && (
                <p className="text-zinc-400">No movies found.</p>
              )}
            </>
          ) : (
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
        </>
      )}
    </main>
  )
}

export default Home
