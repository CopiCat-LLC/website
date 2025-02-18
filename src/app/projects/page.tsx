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
    weight: "400", // Audiowide typically only has one weight
    display: "swap",
  });

export default function ProjectsPage() {
  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-black via-gray-900 to-black text-white">
      
      {/* HERO / HEADER SECTION */}
      <section className="container mx-auto px-4 pt-16 pb-12 text-center">
        <h1 className={`text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 ${audiowide.className}`}>
            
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

          {/* =========== INFCoin Card =========== */}
          <div className="group rounded-lg overflow-hidden border border-neutral-800 bg-neutral-900 transition transform hover:scale-[1.02] hover:shadow-xl p-6">
            {/* OPTIONAL IMAGE or ILLUSTRATION */}
            {/* 
              <div className="relative w-full h-48 mb-4">
                <Image
                  src="/images/inflation-coin.png" 
                  alt="INFCoin Concept"
                  fill
                  className="object-cover"
                />
              </div>
            */}
            <h2 className="text-2xl font-bold mb-2">
              INFCoin (Inflation-Adjusted ERC-20 Token)
            </h2>
            <p className="text-sm text-cyan-400 font-medium mb-4">
              A concept predating Coinbase’s “flat coin” announcement
            </p>
            
            <p className="text-gray-200 mb-3">
              INFCoin dynamically adjusts holder balances based on real-world inflation 
              data, aiming to maintain stable purchasing power. Leveraging ERC-20 standards 
              and OpenZeppelin contracts, it showcases how tokenomics can 
              react to economic conditions.
            </p>
            <ul className="list-disc list-inside text-gray-300 mb-3 space-y-1">
              <li><strong>Adaptive Inflation Hedging</strong> – Balances evolve with monthly CPI updates</li>
              <li><strong>Oracle-Ready</strong> – Future potential to automate CPI data via Chainlink or similar</li>
              <li><strong>OpenZeppelin Standard</strong> – Ensures compatibility with wallets &amp; DeFi protocols</li>
            </ul>
            
            <p className="text-gray-400 text-sm mb-4">
              Explore further improvements like governance mechanisms, advanced inflation triggers, 
              and more rigorous testing for deflation scenarios.
            </p>

            {/* GITHUB LINK */}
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
          
          {/* =========== Placeholder Card =========== */}
          <div className="group rounded-lg overflow-hidden border border-neutral-800 bg-neutral-900 transition transform hover:scale-[1.02] hover:shadow-xl p-6">
            {/* OPTIONAL IMAGE or ILLUSTRATION */}
            {/* 
              <div className="relative w-full h-48 mb-4">
                <Image
                  src="/images/placeholder-project.png"
                  alt="Placeholder Project"
                  fill
                  className="object-cover"
                />
              </div>
            */}
            <h2 className="text-2xl font-bold mb-2">
              [Upcoming Project]
            </h2>
            <p className="text-gray-200 mb-3">
              A sneak peek at our next cutting-edge initiative, blending seamless user 
              experience with decentralized technology. Stay tuned for more details!
            </p>
            <p className="text-gray-400 text-sm">
              We continuously push boundaries—whether through advanced DeFi integrations, 
              novel NFT mechanics, or bridging virtual and physical worlds. 
              Our next project will reflect that commitment.
            </p>
          </div>
        </div>
      </section>

    </main>
  );
}
