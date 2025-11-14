'use client';
import React, { useState } from 'react';
import type { OMDbMovieItem } from '../types/omdb';
import Link from 'next/link';

export default function SearchBar({ onResults }: { onResults?: (items: OMDbMovieItem[]) => void }) {
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<OMDbMovieItem[]>([]);
  const apiKey = process.env.NEXT_PUBLIC_OMDB_API_KEY;

  async function doSearch(term: string) {
    if (!term) {
      setResults([]);
      onResults?.([]);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(term)}&type=movie`);
      const data = await res.json();
      const items = data?.Search ?? [];
      setResults(items);
      onResults?.(items);
    } catch (err) {
      console.error('Search failed', err);
      setResults([]);
      onResults?.([]);
    } finally {
      setLoading(false);
    }
  }

  // simple submit handler
  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    doSearch(q.trim());
  }

  return (
    <div className="mb-4">
      <form onSubmit={onSubmit} className="flex gap-2 items-center max-w-2xl">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search movies (e.g., Inception)"
          className="flex-1 px-3 py-2 rounded-md bg-neutral-800 text-white outline-none"
        />
        <button
          type="submit"
          className="px-3 py-2 bg-white text-black rounded-md disabled:opacity-50"
          disabled={loading}
        >
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>

      {/* Inline results preview (optional) */}
      {results.length > 0 && (
        <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {results.map((m) => (
            <Link key={m.imdbID} href={`/movie/${m.imdbID}`} className="block">
              <div className="w-full h-40 bg-neutral-800 rounded overflow-hidden">
                {m.Poster && m.Poster !== 'N/A' ? (
                  <img src={m.Poster} alt={m.Title} className="w-full h-full object-cover" />
                ) : (
                  <div className="flex items-center justify-center h-full text-neutral-400">No Image</div>
                )}
              </div>
              <p className="mt-2 text-sm text-white truncate">{m.Title}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
