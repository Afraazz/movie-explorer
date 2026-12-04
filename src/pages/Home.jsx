
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchFromTMDB } from '../services/tmdb'
import MovieRow from '../components/MovieRow'
import MovieCard from '../components/MovieCard'
import SearchBar from '../components/SearchBar'
import useDebounce from '../hooks/useDebounce'

function Home() {
  const [trendingMovies, setTrendingMovies] = useState([])
  const [popularMovies, setPopularMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [loadMoreError, setLoadMoreError] = useState('')

  const loaderRef = useRef(null)

  const [search, setSearch] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [searchLoading, setSearchLoading] = useState(false)
  const [searchError, setSearchError] = useState('')

  const debouncedSearch = useDebounce(search, 500)

  // Load initial movies
  useEffect(() => {
    async function getMovies() {
      try {
        const [trending, popular] = await Promise.all([
          fetchFromTMDB('/trending/movie/day'),
          fetchFromTMDB('/movie/popular?page=1'),
        ])

        setTrendingMovies(trending.results)
        setPopularMovies(popular.results)
        setHasMore(popular.page < popular.total_pages)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    getMovies()
  }, [])

  // Fetch the next page
  useEffect(() => {
    if (page === 1) return

    async function loadMoreMovies() {
      setLoadingMore(true)
      setLoadMoreError('')

      try {
        const data = await fetchFromTMDB(
          `/movie/popular?page=${page}`
        )

        setPopularMovies((previousMovies) => [
          ...previousMovies,
          ...data.results,
        ])

        setHasMore(data.page < data.total_pages)
      } catch (err) {
        setLoadMoreError('Unable to load more movies. Please try again.')
      } finally {
        setLoadingMore(false)
      }
    }

    loadMoreMovies()
  }, [page])

  // Observe the bottom of the Popular Movies section
  useEffect(() => {
    const target = loaderRef.current

    if (!target || !hasMore || loading || search.trim()) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loadingMore) {
          setPage((previousPage) => previousPage + 1)
        }
      },
      {
        root: null,
        rootMargin: '200px',
        threshold: 0,
      }
    )

    observer.observe(target)

    return () => observer.disconnect()
  }, [hasMore, loading, loadingMore, search])

  // Search movies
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
      <div className="mb-10 flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          Movie Explorer
        </h1>

        <Link
          to="/favorites"
          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
        >
          ❤️ Favourites
        </Link>
      </div>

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

              {!searchLoading &&
                !searchError &&
                searchResults.length > 0 && (
                  <MovieRow
                    title="Search Results"
                    movies={searchResults}
                  />
                )}

              {!searchLoading &&
                !searchError &&
                searchResults.length === 0 && (
                  <p className="text-zinc-400">No movies found.</p>
                )}
            </>
          ) : (
            <>
              <MovieRow
                title="Trending Movies"
                movies={trendingMovies}
              />

              <h2 className="mb-5 mt-10 text-2xl font-bold">
                Popular Movies
              </h2>

              <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {popularMovies.map((movie) => (
                  <MovieCard key={movie.id} movie={movie} />
                ))}
              </div>

              <div
                ref={loaderRef}
                className="py-8 text-center text-zinc-400"
              >
                {loadingMore && <p>Loading more movies...</p>}

                {loadMoreError && (
                  <p className="text-red-400">{loadMoreError}</p>
                )}

                {!hasMore && (
                  <p>You have reached the end of the movies.</p>
                )}
              </div>
            </>
          )}
        </>
      )}
    </main>
  )
}

export default Home
