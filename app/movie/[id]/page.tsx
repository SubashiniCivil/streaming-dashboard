import { fetchMovieByImdbId } from "@/lib/omdb";
import type { OMDbMovieDetail } from "@/types/omdb";
import Link from "next/link";

type Props = {
  params: Promise<{ id: string }>; // params is a Promise in Next.js
};

export default async function MoviePage({ params }: Props) {
  const { id } = await params; // MUST await (Fix for Vercel build)

  let data: OMDbMovieDetail | null = null;

  try {
    data = await fetchMovieByImdbId(id);
  } catch (err) {
    console.error("API fetch failed:", err);
  }

  if (!data || data.Response === "False") {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <p className="text-white">Movie not found.</p>
        <Link href="/" className="text-sm text-blue-400">
          ← Back
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 text-white">
      <Link href="/" className="text-sm text-blue-300 mb-4 inline-block">
        ← Back to Home
      </Link>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-1/3 bg-neutral-800 rounded overflow-hidden">
          {data.Poster && data.Poster !== "N/A" ? (
            <img
              src={data.Poster}
              alt={data.Title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-80 flex items-center justify-center text-neutral-400">
              No Image
            </div>
          )}
        </div>

        <div className="flex-1">
          <h1 className="text-2xl md:text-4xl font-bold mb-2">{data.Title}</h1>
          <p className="text-sm text-neutral-300 mb-4">{data.Plot}</p>

          <div className="space-y-2 text-sm">
            <div>
              <strong>Released:</strong> {data.Released ?? data.Year ?? "—"}
            </div>
            <div>
              <strong>Genre:</strong> {data.Genre ?? "—"}
            </div>
            <div>
              <strong>Director:</strong> {data.Director ?? "—"}
            </div>
            <div>
              <strong>Actors:</strong> {data.Actors ?? "—"}
            </div>
            <div>
              <strong>IMDB Rating:</strong> {data.imdbRating ?? "—"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
