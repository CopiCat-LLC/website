"use client";

import Image from "next/image";
import Link from "next/link";
/** 1) Import all three fonts from next/font/google */
import {
  Space_Mono,
  Audiowide,
  VT323,
  Staatliches,
  Orbitron,
} from "next/font/google";

/** 2) Configure Space Mono (global), plus others for special sections */
const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const audiowide = Audiowide({
  subsets: ["latin"],
  weight: "400", // Audiowide typically only has one weight
  display: "swap",
});

const vt323 = VT323({
  subsets: ["latin"],
  weight: "400", // Single weight
  display: "swap",
});

const staatliches = Staatliches({
  subsets: ["latin"],
  weight: "400", // Single weight
  display: "swap",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: "400", // Single weight
  display: "swap",
});

export default function Home() {
  return (
    <main
      // Apply Space Mono globally
      className={`min-h-screen w-full bg-black text-white ${spaceMono.className}`}
    >
      {/* HEADER with thin black strip on top, then white nav bar */}
      <header className="shadow-sm">
        {/* Thin BLACK bar at the top (2px tall) */}
        <div className="bg-black h-2" />

        {/* White nav area with black text */}
        <div className="bg-white text-black border-b border-neutral-200">
          <div className="container mx-auto flex items-center justify-between px-4 py-2">
            {/* LOGO SECTION */}
            <div className="flex items-center space-x-2">
              <Image
                src="/images/6.svg"
                alt="CopiCat Logo"
                width={40}
                height={40}
                className="hidden sm:block spin-hover-infinite inline-block"
              />
              {/* Use Audiowide for the navbar brand name */}
              <span className={`${audiowide.className} text-xl font-bold rock-hover`}>
                CopiCat
              </span>
            </div>

            {/* NAV LINKS: About -> Projects -> Contact */}
            <nav className="space-x-6">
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

      {/* HERO SECTION */}
      <section className="flex flex-col items-center justify-center text-center px-4 pt-20 pb-16">
        {/* Audiowide for main hero heading */}
        <h1 className={`text-5xl font-bold mb-4 ${audiowide.className}`}>
          CopiCat
          <br />
          <span className="text-2xl font-normal">
            Blockchain &amp; AI Solutions
          </span>
        </h1>
        <p className="max-w-2xl text-lg text-gray-300 mb-8">
          Where Curiosity Meets Code.
        </p>
        <Link
          href="/contact"
          className="bg-cyan-600 hover:bg-indigo-600 text-white px-4 py-2 rounded shake-hover"
        >
          Get Started
        </Link>
      </section>

      {/* SERVICES SECTION */}
      <section className="py-16 px-4 bg-neutral-900">
        <div className="container mx-auto text-center">
          {/* Audiowide for "Our Expertise" heading */}
          <h2 className={`text-3xl font-bold mb-4 ${audiowide.className}`}>
            Our Expertise
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-10">
            Driven by a distinctly creative edge and backed by experience at multiple Fortune 500 giants. We craft bold, forward-thinking solutions
            that redefine the boundaries of innovation.
          </p>

          {/* Updated grid to lg:grid-cols-4 for four cards */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* CARD 1: Blockchain */}
            <div className="rounded bg-black p-6 text-left border border-neutral-800">
              <h3 className={`text-l font-semibold mb-2 ${staatliches.className}`}>
                Blockchain &amp; Decentralized Applications
              </h3>
              <p className={`text-gray-300 ${vt323.className}`}>
                Build secure, decentralized applications on popular blockchains.
              </p>
            </div>

            {/* CARD 2: Machine Learning */}
            <div className="rounded bg-black p-8 text-left border border-neutral-800">
              <h3 className={`text-l font-semibold mb-2 ${vt323.className}`}>
                Machine Learning & Generative AI
              </h3>
              <p className={`text-gray-300 ${staatliches.className}`}>
                Leverage advanced AI models to gain insights and drive automation.
              </p>
            </div>

            {/* CARD 3: Full-Stack */}
            <div className="rounded bg-black p-6 text-left border border-neutral-800">
              <h3 className={`text-l font-semibold mb-2 ${vt323.className}`}>
                Full-Stack Development
              </h3>
              <p className={`text-gray-300 ${orbitron.className}`}>
                End-to-end web and mobile solutions using Next.js, React, Node.js, and more.
              </p>
            </div>

            {/* CARD 4: World-Class Technology Consulting */}
            <div className="rounded bg-black p-6 text-left border border-neutral-800">
              <h3 className={`text-l font-semibold mb-2 ${orbitron.className}`}>
                World-Class Technology Consulting
              </h3>
              <p className="text-gray-400 max-w-2xl mx-auto mb-10">
                We bring enterprise-grade expertise from multiple Fortune 50 giants,
                bridging next-gen solutions with real-world best practices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA / QUOTE SECTION */}
      <section className="py-16 px-4 text-center bg-black">
        <div className="container mx-auto">
          {/* Audiowide for "Ready to Innovate?" heading */}
          <h2 className={`text-3xl font-bold mb-4 ${audiowide.className}`}>
            Ready to Innovate?
          </h2>
          <p className="text-gray-300 max-w-xl mx-auto mb-8">
            Let's discuss your project and explore how CopiCat can help transform
            your business.
          </p>
          <Link
            href="/contact"
            className="inline-block rounded bg-cyan-600 py-3 px-6 text-lg font-semibold text-white hover:bg-indigo-700 transition-colors shake-hover"
          >
            Schedule a Consultation
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white border-t border-neutral-200 py-4 text-black">
        <div className="container mx-auto text-center text-sm">
          &copy; {new Date().getFullYear()} CopiCat. All rights reserved.
        </div>
      </footer>

      {/* Thin black bar at bottom */}
      <div className="bg-black h-2" />
    </main>
  );
}
