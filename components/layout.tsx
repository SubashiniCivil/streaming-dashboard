// app/layout.tsx
import './globals.css';
import React from 'react';
import Header from '../components/Header';

export const metadata = {
  title: 'Streaming Dashboard',
  description: 'Mini streaming dashboard - Next.js + TypeScript + Tailwind',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-neutral-900 text-white">
        <Header />
        {/* add top padding equal to header height */}
        <main className="pt-16">
          {children}
        </main>
      </body>
    </html>
  );
}
