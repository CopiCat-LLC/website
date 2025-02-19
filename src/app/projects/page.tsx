"use client";

import React from "react";
import Image from "next/image";
import {
  Space_Mono,
  Audiowide,
  VT323,
  Staatliches,
  Orbitron,
} from "next/font/google";

const audiowide = Audiowide({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export default function ProjectsPage() {
  return (
    <main
      className="
       min-h-screen w-full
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
          {/* 1) INFCoin Card */}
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
              Explore further improvements like governance mechanisms, advanced
              inflation triggers, and more rigorous testing for deflation
              scenarios.
            </p>
            <a
              href="https://github.com/Cryptolyfe/Inflation_Rate_Coin"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 px-4 py-2 text-sm font-semibold text-white bg-cyan-600 
                         hover:bg-cyan-500 rounded transition-colors"
            >
              View GitHub Repo
            </a>
          </div>

          {/* 2) Model Trace (Coming-Soon) Card */}
          <div className="group rounded-lg overflow-hidden border border-neutral-800 bg-neutral-900 transition transform hover:scale-[1.02] hover:shadow-xl p-6">
            <h2 className="text-2xl font-bold mb-2">Model Trace (Coming-Soon)</h2>
            <p className="text-gray-200 mb-3">
              Our next-generation initiative for end-to-end AI model visibility,
              exploring advanced blockchain synergies to track model creation,
              training, and usage. By ensuring transparent, tamper-proof records
              throughout an AI model’s lifecycle, Model Trace aims to set new
              standards in compliance and accountability—details coming soon.
            </p>
            <p className="text-gray-400 text-sm">
              Designed to offer unique transparency in AI-driven solutions,
              Model Trace will combine real-time data logging with cryptographic
              safeguards, ensuring trust remains at the heart of innovation.
            </p>
          </div>

          {/* 3) Charity Chain Card */}
          <div className="group rounded-lg overflow-hidden border border-neutral-800 bg-neutral-900 transition transform hover:scale-[1.02] hover:shadow-xl p-6">
            <h2 className="text-2xl font-bold mb-2">Charity-Chain</h2>
            <p className="text-gray-200 mb-3">
              A blockchain-based donation platform designed to bring full
              transparency and accountability to charitable giving. By recording
              every transaction on a public, tamper-proof ledger, Charity Chain
              seeks to eliminate fraud while empowering donors to track exactly
              how their contributions are used.
            </p>
            <ul className="list-disc list-inside text-gray-300 mb-3 space-y-1">
              <li>
                <strong>Secure Smart Contracts</strong> – Automates fund
                distribution for verified charities
              </li>
              <li>
                <strong>Real-Time Audit Trails</strong> – Enables anyone to view
                transaction histories and allocations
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

          {/* 4) KRBYLAND Card */}
          <div className="group rounded-lg overflow-hidden border border-neutral-800 bg-neutral-900 transition transform hover:scale-[1.02] hover:shadow-xl p-6">
            <h2 className="text-2xl font-bold mb-2">KRBYLAND</h2>
            <p className="text-gray-200 mb-3">
              An immersive metaverse venue crafted for interactive concerts and
              DJ sets. KRBYLAND seamlessly syncs MIDI and live audio with
              dynamic visuals, turning virtual performances into vibrant,
              communal experiences in real time.
            </p>
            <ul className="list-disc list-inside text-gray-300 mb-3 space-y-1">
              <li>
                <strong>Audio &amp; MIDI Sync</strong> – Stage lighting and
                effects react to the beat
              </li>
              <li>
                <strong>Customizable Avatars</strong> – Fans can personalize
                their presence and explore unique venues
              </li>
              <li>
                <strong>Live Social Engagement</strong> – Chat, voice, and
                interactive emotes replicate a true concert vibe
              </li>
            </ul>
            <p className="text-gray-400 text-sm">
              KRBYLAND transforms music shows into collaborative art, uniting
              artists and audiences from across the globe in an electrifying
              virtual world.
            </p>
          </div>

          {/* 5) Placeholder Card */}
          <div className="group rounded-lg overflow-hidden border border-neutral-800 bg-neutral-900 transition transform hover:scale-[1.02] hover:shadow-xl p-6">
            <h2 className="text-2xl font-bold mb-2">[Upcoming Project]</h2>
            <p className="text-gray-200 mb-3">
              A sneak peek at our next cutting-edge initiative, blending
              seamless user experience with decentralized technology. Stay tuned
              for more details!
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
  );
}
