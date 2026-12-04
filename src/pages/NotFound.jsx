
import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 p-6 text-white">
      <h1 className="text-5xl font-bold">404</h1>

      <p className="mt-4 text-zinc-400">
        Sorry, this page could not be found.
      </p>

      <Link
        to="/"
        className="mt-6 rounded-lg bg-zinc-800 px-5 py-3 hover:bg-zinc-700"
      >
        Back to Home
      </Link>
    </main>
  )
}

export default NotFound
