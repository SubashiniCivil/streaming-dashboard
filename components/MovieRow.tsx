// components/MovieRow.tsx
'use client';
import Link from 'next/link';
import React from 'react';
import type { OMDbMovieItem } from '../types/omdb';

export default function MovieRow({ movies, categoryTitle }: { movies: OMDbMovieItem[]; categoryTitle: string }) {
  return (
    <section className="mb-6">
      <h3 className="text-lg font-semibold mb-2 text-white">{categoryTitle}</h3>
      <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory py-2">
        {movies?.map((m, index) => (
          <Link key={`${m.imdbID}-${index}`} href={`/movie/${m.imdbID}`} className="min-w-[140px] shrink-0 snap-start">
            <div className="relative w-[140px] h-[210px] rounded-md overflow-hidden bg-neutral-800">
              {m.Poster && m.Poster !== 'N/A' ? (
                // using plain img to avoid next/image domain config for now
                <img src={m.Poster} alt={m.Title} className="w-full h-full object-cover" />
              ) : (
                <div className="flex items-center justify-center h-full text-neutral-400">No Image</div>
              )}
            </div>
            <p className="mt-2 text-sm truncate w-[140px] text-white">{m.Title}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
