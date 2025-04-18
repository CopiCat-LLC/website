// src/app/layout.tsx
"use client";

import "./globals.css";
import Image from "next/image";
import Link from "next/link";
import { Audiowide } from "next/font/google";

// Load Audiowide font for logo text
const audiowide = Audiowide({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* ――――――――――――――――――――――――――――――――――――― */}
      {/* Favicon */}
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      {/* ――――――――――――――――――――――――――――――――――――― */}

      <body>
        <header className="shadow-sm">
          <div className="bg-black h-2" />
          <div className="bg-white text-black border-b border-neutral-200">
            <div className="container mx-auto flex flex-wrap items-center justify-between px-4 py-2">
              {/* LOGO SECTION */}
              <div className="flex items-center space-x-2">
                <Image
                  src="/images/copicat_t21.png"
                  alt="CopiCat Logo"
                  width={40}
                  height={40}
                  className="spin-hover-infinite inline-block"
                />
                <span className={`${audiowide.className} text-xl font-bold rock-hover`}>
                  CopiCat
                </span>
              </div>

              {/* NAV LINKS (wrapped on small screens) */}
              <nav className="flex flex-wrap justify-center sm:justify-end space-x-4 sm:space-x-6 py-2">
                <Link href="/" className="hover:text-cyan-500 transition-colors">
                  Home
                </Link>
                <Link href="/about" className="hover:text-cyan-500 transition-colors">
                  About
                </Link>
                <Link href="/projects" className="hover:text-cyan-500 transition-colors">
                  Projects
                </Link>
                <Link href="/contact" className="hover:text-cyan-500 transition-colors">
                  Contact
                </Link>
              </nav>
            </div>
          </div>
        </header>

        {children}

        {/* FOOTER */}
        <footer className="bg-white border-t border-neutral-200 py-4 text-black">
          <div className="container mx-auto space-y-3 text-center">
            <div className="text-sm">
              &copy; {new Date().getFullYear()} CopiCat. All rights reserved.
            </div>
            <div className="flex justify-center space-x-4">
              <a
                href="https://x.com/copicat_?s=11"
                target="_blank"
                rel="noopener"
                className="text-black hover:text-cyan-500"
              >
                {/* Twitter Icon */}
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.37 8.59 8.59 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.3 3.9A12.14 12.14 0 0 1 3.15 4.6a4.28 4.28 0 0 0 1.33 5.72 4.26 4.26 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.44 4.2 4.28 4.28 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98A8.59 8.59 0 0 1 2 19.54a12.13 12.13 0 0 0 6.57 1.92c7.88 0 12.19-6.53 12.19-12.2 0-.19 0-.39-.01-.58A8.7 8.7 0 0 0 24 5.5a8.6 8.6 0 0 1-2.54.7z"/>
                </svg>
              </a>
              <a
                href="https://github.com/CopiCat-LLC"
                target="_blank"
                rel="noopener"
                className="text-black hover:text-gray-700"
              >
                {/* GitHub Icon */}
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48 0-.24-.01-.87-.01-1.71-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.1-1.47-1.1-1.47-.9-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.96 0-1.1.39-2 .1-2.71 0 0 .84-.27 2.75 1.02A9.54 9.54 0 0 1 12 6.8a9.5 9.5 0 0 1 2.5.34c1.9-1.29 2.75-1.02 2.75-1.02.54 1.39.2 2.31.1 2.56.62.34 1 .79 1 1.68 0 3.86-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85 0 1.34-.01 2.42-.01 2.75 0 .27.18.58.69.48A10 10 0 0 0 12 2z"/>
                </svg>
              </a>
              <a
                href="https://warpcast.com/copicat"
                target="_blank"
                rel="noopener"
                className="text-black hover:text-purple-600"
              >
                {/* Warpcast Icon */}
                <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                  <text x="6" y="18" fontSize="16" fontFamily="Arial" fontWeight="bold">W</text>
                </svg>
              </a>
            </div>
          </div>
        </footer>
        <div className="bg-black h-2" />
      </body>
    </html>
  );
}
