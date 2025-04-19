// src/app/layout.tsx
"use client";

import "./globals.css";
import Navbar from "@/components/Navbar";     // brand‑new hamburger menu

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* bump v= whenever you change the image to bust the cache */}
        <link rel="icon" href="/favicon.ico?v=20250419" />
      </head>

      <body>
        {/* top accent bar */}
        <div className="bg-black h-2" />

        {/* hamburger header (logo + menu) */}
        <Navbar />

        {/* page content */}
        {children}

        {/* footer */}
        <footer className="bg-white border-t border-neutral-200 py-4 text-black">
          <div className="container mx-auto space-y-3 text-center">
            <div className="text-sm">
              &copy; {new Date().getFullYear()} CopiCat. All rights reserved.
            </div>
          </div>
        </footer>

        {/* bottom accent bar */}
        <div className="bg-black h-2" />
      </body>
    </html>
  );
}
