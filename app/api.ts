const API_KEY = process.env.OMDB_API_KEY
const BASE_URL = "https://www.omdbapi.com/"

export async function fetchMovies(searchTerm: string) {
  const res = await fetch(`${BASE_URL}?s=${searchTerm}&apikey=${API_KEY}`)
  if (!res.ok) throw new Error("Failed to fetch movies")
  const data = await res.json()
  return data.Search || []
}

export async function fetchMovieById(id: string) {
  const res = await fetch(`${BASE_URL}?i=${id}&apikey=${API_KEY}`)
  if (!res.ok) throw new Error("Failed to fetch movie details")
  return res.json()
}
