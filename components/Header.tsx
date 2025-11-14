// components/Header.tsx
'use client';
import Link from 'next/link';
import React from 'react';

export default function Header() {
  return (
   <header className="fixed top-0 left-0 right-0 z-[9999] bg-red-600 text-white">

      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-white">
          Streaming Dashboard
        </Link>

        <nav className="flex items-center gap-4">
          <Link href="/" className="text-sm text-neutral-200 hover:underline">
            Home
          </Link>
          <a
            href="#"
            className="text-sm text-neutral-200 hover:underline"
            onClick={(e) => e.preventDefault()}
          >
            My List
          </a>
        </nav>
      </div>
    </header>
  );
}
