// lib/omdb.ts
const BASE = 'https://www.omdbapi.com/';
const API_KEY = process.env.NEXT_PUBLIC_OMDB_API_KEY ?? '';


if (!API_KEY) {
  throw new Error('OMDB_API_KEY is not set in .env.local');
}

async function fetchFromOmdb(params: Record<string, string>) {
  const url = new URL(BASE);
  url.searchParams.set('apikey', API_KEY);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  const res = await fetch(url.toString());
  if (!res.ok) throw new Error(`OMDb fetch failed: ${res.status}`);
  return res.json();
}

export async function searchByQuery(query: string) {
  // s = search term, type=movie, page=1
  return fetchFromOmdb({ s: query, type: 'movie', page: '1' });
}

export async function fetchMovieByImdbId(imdbID: string) {
  // i = imdb id, plot=full for full plot
  return fetchFromOmdb({ i: imdbID, plot: 'full' });
}
