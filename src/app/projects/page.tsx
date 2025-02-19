"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Space_Mono,
  Audiowide,
  VT323,
  Staatliches,
  Orbitron,
} from "next/font/google";

// Keeping your existing fonts & config as-is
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

export default function ProjectsPage() {
  return (
    <>
      {/* HEADER (Thin black line + White navbar) */}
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
            {/* NAV LINKS */}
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

      {/* MAIN CONTENT */}
      <main
        className="
          min-h-screen
          w-full
          bg-gradient-to-b
          from-black
          to-blue-300
          text-white
        "
      >
        {/* HERO / HEADER SECTION */}
        <section className="container mx-auto px-4 pt-16 pb-12 text-center">
          <h1
            className={`text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 ${audiowide.className}`}
          >
            Where Innovation Meets Reality
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            Forward-thinking blockchain &amp; Web3 initiatives that redefine
            innovation and real-world impact.
          </p>
        </section>

        {/* PROJECT CARDS SECTION */}
        <section className="container mx-auto px-4 pb-16">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {/* 1) Model Trace (Coming Soon) */}
            <div className="group rounded-lg overflow-hidden border border-neutral-800 bg-neutral-900 transition transform hover:scale-[1.02] hover:shadow-xl p-6">
              <h2 className="text-2xl font-bold mb-2">Model Trace (Coming-Soon)</h2>
              <p className="text-gray-200 mb-3">
                Our next-generation initiative for end-to-end AI model
                visibility, exploring advanced blockchain synergies to track
                model creation, training, and usage.
              </p>
              <p className="text-gray-400 text-sm">
                Designed to offer unique transparency in AI-driven solutions,
                Model Trace will combine real-time data logging with
                cryptographic safeguards, ensuring trust remains at the heart of
                innovation.
              </p>
            </div>

            {/* 2) Recovery Protocol (Coming Soon) */}
            <div className="group rounded-lg overflow-hidden border border-neutral-800 bg-neutral-900 transition transform hover:scale-[1.02] hover:shadow-xl p-6">
              <h2 className="text-2xl font-bold mb-2">
                Recovery Protocol (Coming Soon)
              </h2>
              <p className="text-gray-200 mb-3">
                A universal asset discovery and consolidation solution to find
                lost, hidden, or forgotten tokens across multiple chains and
                seamlessly recover them into a single wallet.
              </p>
              <p className="text-gray-200 mb-3">
                By integrating bridging solutions and cross-chain indexing, users can reclaim
                stranded liquidity, track down overlooked balances, and unify
                their holdings under advanced security safeguards.
              </p>
              <p className="text-gray-400 text-sm">
                Future enhancements include social recovery, gas abstraction, and multi-chain
                bridging for a truly seamless experience.
              </p>
            </div>

            {/* 3) INFCoin Card */}
            <div className="group rounded-lg overflow-hidden border border-neutral-800 bg-neutral-900 transition transform hover:scale-[1.02] hover:shadow-xl p-6">
              <h2 className="text-2xl font-bold mb-2">
                INFCoin (Inflation-Adjusted ERC-20 Token)
              </h2>
              <p className="text-sm text-cyan-400 font-medium mb-4">
                A concept predating Coinbase’s “flat coin” announcement
              </p>
              <p className="text-gray-200 mb-3">
                INFCoin dynamically adjusts holder balances based on real-world
                inflation data, aiming to maintain stable purchasing power.
                Leveraging ERC-20 standards and OpenZeppelin contracts, it
                showcases how tokenomics can react to economic conditions.
              </p>
              <ul className="list-disc list-inside text-gray-300 mb-3 space-y-1">
                <li>
                  <strong>Adaptive Inflation Hedging</strong> – Balances evolve
                  with monthly CPI updates
                </li>
                <li>
                  <strong>Oracle-Ready</strong> – Potential to automate CPI data
                  via Chainlink
                </li>
                <li>
                  <strong>OpenZeppelin Standard</strong> – Ensures compatibility
                  with wallets &amp; DeFi protocols
                </li>
              </ul>
              <p className="text-gray-400 text-sm mb-4">
                Explore further improvements like governance mechanisms,
                advanced inflation triggers, and more rigorous testing for
                deflation scenarios.
              </p>
              <a
                href="https://github.com/Cryptolyfe/Inflation_Rate_Coin"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 px-4 py-2 text-sm font-semibold text-white bg-cyan-600 hover:bg-cyan-500 rounded transition-colors"
              >
                View GitHub Repo
              </a>
            </div>

            {/* 4) Charity Chain Card */}
            <div className="group rounded-lg overflow-hidden border border-neutral-800 bg-neutral-900 transition transform hover:scale-[1.02] hover:shadow-xl p-6">
              <h2 className="text-2xl font-bold mb-2">Charity-Chain</h2>
              <p className="text-gray-200 mb-3">
                A blockchain-based donation platform designed to bring full
                transparency and accountability to charitable giving.
              </p>
              <ul className="list-disc list-inside text-gray-300 mb-3 space-y-1">
                <li>
                  <strong>Secure Smart Contracts</strong> – Automates fund
                  distribution for verified charities
                </li>
                <li>
                  <strong>Real-Time Audit Trails</strong> – Enables anyone to
                  view transaction histories
                </li>
                <li>
                  <strong>Open Data</strong> – Encourages transparency and
                  mitigates misuse of donated funds
                </li>
              </ul>
              <p className="text-gray-400 text-sm">
                Charity Chain aims to revolutionize the nonprofit sector by
                boosting donor confidence and improving accountability worldwide.
              </p>
            </div>

            {/* 5) KRBYLAND Card */}
            <div className="group rounded-lg overflow-hidden border border-neutral-800 bg-neutral-900 transition transform hover:scale-[1.02] hover:shadow-xl p-6">
              <h2 className="text-2xl font-bold mb-2">KRBYLAND</h2>
              <p className="text-gray-200 mb-3">
                An immersive metaverse venue crafted for interactive concerts
                and DJ sets, syncing MIDI and live audio with dynamic visuals.
              </p>
              <ul className="list-disc list-inside text-gray-300 mb-3 space-y-1">
                <li>
                  <strong>Audio &amp; MIDI Sync</strong> – Stage lighting and
                  effects react to the beat
                </li>
                <li>
                  <strong>Customizable Avatars</strong> – Fans can personalize
                  their presence
                </li>
                <li>
                  <strong>Live Social Engagement</strong> – Chat, voice, and
                  interactive emotes replicate a true concert vibe
                </li>
              </ul>
              <p className="text-gray-400 text-sm">
                KRBYLAND transforms music shows into collaborative art,
                uniting artists and audiences globally in an electrifying
                virtual world.
              </p>
            </div>

            {/* 6) Placeholder Card */}
            <div className="group rounded-lg overflow-hidden border border-neutral-800 bg-neutral-900 transition transform hover:scale-[1.02] hover:shadow-xl p-6">
              <h2 className="text-2xl font-bold mb-2">[Upcoming Project]</h2>
              <p className="text-gray-200 mb-3">
                A sneak peek at our next cutting-edge initiative, blending
                seamless user experience with decentralized technology.
              </p>
              <p className="text-gray-400 text-sm">DANNY BOY!!!!</p>
            </div>
          </div>
        </section>

        {/* LARGE LOGO SECTION */}
        <section className="py-16 flex justify-center">
          <Image
            src="/images/copicat_t2.png"
            alt="Large CopiCat Logo"
            width={500}
            height={500}
            className="object-contain"
          />
        </section>
      </main>

      {/* FOOTER (White) + Thin Black Bar */}
      <footer className="bg-white border-t border-neutral-200 py-4 text-black">
        <div className="container mx-auto text-center text-sm">
          &copy; 2023 CopiCat. All rights reserved.
        </div>
      </footer>
      <div className="bg-black h-2" />
    </>
  );
}
