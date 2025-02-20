"use client";

import "./globals.css"; // if needed
import Image from "next/image";
import Link from "next/link";
import { Audiowide } from "next/font/google"; // or other fonts you use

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
      <body>
        <header className="shadow-sm">
          <div className="bg-black h-2" />
          <div className="bg-white text-black border-b border-neutral-200">
            <div className="container mx-auto flex items-center justify-between px-4 py-0">
              {/* LOGO SECTION */}
              <div className="flex items-center space-x-2">
                <Image
                  src="/images/copicat_t21.png"
                  alt="CopiCat Logo"
                  width={40}
                  height={40}
                  className="hidden sm:block spin-hover-infinite inline-block"
                />
                <span className={`${audiowide.className} text-xl font-bold rock-hover`}>
                  CopiCat
                </span>
              </div>

              {/* NAV LINKS (with cyan hover) */}
              <nav className="space-x-6">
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
          <div className="container mx-auto text-center text-sm">
            &copy; 2023 CopiCat. All rights reserved.
          </div>
        </footer>
        <div className="bg-black h-2" />
      </body>
    </html>
  );
}
