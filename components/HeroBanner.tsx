// components/HeroBanner.tsx
import React from 'react';
import Link from 'next/link';

type Props = {
  movie: {
    Title: string;
    Year: string;
    imdbID: string;
    Poster: string;
  } | null;
};

export default function HeroBanner({ movie }: Props) {
  if (!movie) return null;

  const poster = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : '';

  return (
    <section className="relative h-[420px] md:h-[520px] w-full mb-6 bg-neutral-800">
      {poster ? (
        // Use plain img to avoid next/image domain config issues while developing
        <img src={poster} alt={movie.Title} className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full bg-neutral-700" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
      <div className="absolute bottom-8 left-6 max-w-2xl text-white">
        <h2 className="text-3xl md:text-5xl font-bold">{movie.Title}</h2>
        <p className="mt-2 text-sm md:text-base">Released: {movie.Year}</p>
        <div className="mt-4">
          <Link href={`/movie/${movie.imdbID}`} className="px-4 py-2 bg-white text-black rounded-md">
            View
          </Link>
        </div>
      </div>
    </section>
  );
}
