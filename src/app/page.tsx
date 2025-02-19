"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Space_Mono,
  Audiowide,
  VT323,
  Staatliches,
  Orbitron,
} from "next/font/google";

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const audiowide = Audiowide({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const vt323 = VT323({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const staatliches = Staatliches({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export default function Home() {
  return (
    <main
      className={`min-h-screen w-full bg-black text-white ${spaceMono.className}`}
    >
      {/* HEADER */}
      <header className="shadow-sm">
        {/* Thin BLACK bar at the top */}
        <div className="bg-black h-2" />

        {/* White nav area */}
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
              <span
                className={`${audiowide.className} text-xl font-bold rock-hover`}
              >
                CopiCat
              </span>
            </div>
            {/* NAV LINKS */}
            <nav className="space-x-6">
              <Link
                href="/about"
                className="hover:text-cyan-500 transition-colors"
              >
                About
              </Link>
              <Link
                href="/projects"
                className="hover:text-cyan-500 transition-colors"
              >
                Projects
              </Link>
              <Link
                href="/contact"
                className="hover:text-cyan-500 transition-colors"
              >
                Contact
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="flex flex-col items-center justify-center text-center px-4 pt-20 pb-16">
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
          className="bg-cyan-600 hover:bg-indigo-600 text-white px-4 py-2 rounded pulse-hover"
        >
          Get Started
        </Link>
      </section>

      {/* SERVICES SECTION */}
      <section className="py-16 px-4 bg-neutral-900">
        <div className="container mx-auto text-center">
          <h2 className={`text-3xl font-bold mb-4 ${audiowide.className}`}>
            Our Expertise
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-10">
            Driven by a distinctly creative edge and backed by experience at
            multiple Fortune 500 giants. We craft bold, forward-thinking
            solutions that redefine the boundaries of innovation.
          </p>

          {/* 4-column grid on large screens */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* CARD 1: Blockchain */}
            <div className="rounded bg-black p-6 text-center border border-neutral-800">
              <h3 className={`text-lg font-semibold mb-2 ${staatliches.className}`}>
                Blockchain <br></br> &amp; <br></br> Decentralized Applications
              </h3>
              <p className={`text-gray-300 ${vt323.className}`}>
                Build secure, decentralized applications on popular blockchains.
              </p>
            </div>

            {/* CARD 2: Machine Learning */}
            <div className="rounded bg-black p-6 text-center border border-neutral-800">
              <h3 className={`text-lg font-semibold mb-2 ${staatliches.className}`}>
                Machine Learning <br></br> &amp; <br></br> Generative AI
              </h3>
              <p className={`text-gray-300 ${vt323.className}`}>
                Leverage advanced AI models to gain insights and drive automation.
              </p>
            </div>

            {/* CARD 3: Full-Stack Development & Production (UPDATED) */}
            <div className="rounded bg-black p-6 text-center border border-neutral-800">
              <h3 className={`text-lg font-semibold mb-2 ${staatliches.className}`}>
                Full-Stack Development <br></br> &amp; <br></br> Production
              </h3>
              <p className={`text-gray-300 ${vt323.className} mb-2`}>
                From concept to containerization, ensuring robust performance
                and reliability:
              </p>
              <ul className="list-disc list-inside text-gray-300 mb-3 text-base">
          
              </ul>
              <p className={`text-gray-300 ${vt323.className}`}>
                Scale applications seamlessly with modern DevOps practices.
              </p>
            </div>

            {/* CARD 4: Technology Consulting */}
            <div className="rounded bg-black p-6 text-center border border-neutral-800">
              <h3 className={`text-lg font-semibold mb-2 ${staatliches.className}`}>
                World-Class Technology Consulting
              </h3>
              <p className={`text-gray-300 ${vt323.className}`}>
                We bring enterprise-grade expertise from multiple Fortune 50
                giants, bridging next-gen solutions with real-world best
                practices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA / QUOTE SECTION */}
      <section className="py-16 px-4 text-center bg-black">
        <div className="container mx-auto">
          <h2 className={`text-3xl font-bold mb-4 ${audiowide.className}`}>
            Ready to Innovate?
          </h2>
          <p className="text-gray-300 max-w-xl mx-auto mb-8">
            Let&apos;s discuss your project and explore how CopiCat can help
            transform your business.
          </p>
          <Link
            href="/contact"
            className="inline-block rounded bg-cyan-600 py-3 px-6 text-lg font-semibold text-white hover:bg-indigo-700 transition-colors pulse-hover"
          >
            Schedule a Consultation
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white border-t border-neutral-200 py-4 text-black">
        <div className="container mx-auto text-center text-sm">
          &copy; 2023 CopiCat. All rights reserved.
        </div>
      </footer>
      <div className="bg-black h-2" />
    </main>
  );
}
