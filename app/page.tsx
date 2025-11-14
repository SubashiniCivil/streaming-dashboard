// app/page.tsx
import HeroBanner from '../components/HeroBanner';
import MovieRow from '../components/MovieRow';
import SearchBar from '../components/SearchBar';
import type { OMDbMovieItem, OMDbSearchResult } from '../types/omdb';
import { searchByQuery } from '../lib/omdb';

export const revalidate = 0; // keep fresh during dev

export default async function HomePage() {
  // Choose keywords as simple "categories"
  const queries = ['Marvel', 'Batman', 'Star Wars'];

  // Fetch in parallel (server-side)
  const results = await Promise.all(queries.map((q) => searchByQuery(q)));

  // Convert results safely to arrays of OMDbMovieItem
  const lists: OMDbMovieItem[][] = (results as OMDbSearchResult[]).map((r) => (r?.Search ? r.Search : []));

  const heroMovie = lists[0]?.[0] ?? lists[1]?.[0] ?? null;

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      {/* Search bar (client) */}
      <SearchBar />

      {/* Hero + category rows */}
      {heroMovie && <HeroBanner movie={heroMovie} />}
      <section>
        <MovieRow movies={lists[0]} categoryTitle="Marvel & Superhero" />
        <MovieRow movies={lists[1]} categoryTitle="Batman" />
        <MovieRow movies={lists[2]} categoryTitle="Star Wars & Sci-Fi" />
      </section>
    </div>
  );
}
