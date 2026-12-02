
import { Search } from 'lucide-react'

function SearchBar({ search, setSearch }) {
  return (
    <div className="mb-8 flex items-center gap-3 rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3">
      <Search size={20} className="text-zinc-400" />

      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search for movies..."
        className="w-full bg-transparent text-white outline-none placeholder:text-zinc-500"
      />
    </div>
  )
}

export default SearchBar