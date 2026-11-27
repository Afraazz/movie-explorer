
const BASE_URL = 'https://api.themoviedb.org/3'

const TOKEN = import.meta.env.VITE_TMDB_ACCESS_TOKEN

export async function fetchFromTMDB(endpoint) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      accept: 'application/json',
    },
  })

  if (!response.ok) {
    throw new Error(`TMDB API Error: ${response.status}`)
  }

  return response.json()
}
