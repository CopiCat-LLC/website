"use client";

import React from "react";
import Image from "next/image";
import {
  Audiowide
} from "next/font/google";

// Same font setup as other pages

const audiowide = Audiowide({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export default function ProjectsPage() {
  return (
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
      {/* HERO SECTION */}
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
          {/* 1) Model Trace (Proof‑of‑Concept) */}
          <div className="group rounded-lg overflow-hidden border border-neutral-800 bg-neutral-900 transition transform hover:scale-[1.02] hover:shadow-xl p-6">
            <h2 className="text-2xl font-bold mb-2">
              Model Trace (Proof‑of‑Concept)
            </h2>
            <p className="text-gray-200 mb-3">
              Our on‑chain registry POC, deployed on Avalanche’s Fuji testnet,
              immutably records every step of your ML workflow—from data
              fingerprinting through model versioning to inference logs.
            </p>
            <ul className="list-disc list-inside text-gray-300 mb-4 space-y-1">
              <li>
                <strong>Dataset Fingerprints</strong>: SHA‑256 hashes of
                training sets stored on‑chain.
              </li>
              <li>
                <strong>Version Control</strong>: Auto‑incremented model
                versions with IPFS pointers.
              </li>
              <li>
                <strong>Inference Audit</strong>: Timestamped invocation
                records for every prediction.
              </li>
              <li>
                <strong>Cryptographic Guarantees</strong>: All entries signed
                by the deployer’s key.
              </li>
            </ul>
            <p className="text-gray-400 text-sm mb-4">
              Next up: full on‑chain governance proposals for model updates,
              and automated drift‑detection oracles.
            </p>
            <a
              href="https://github.com/Cryptolyfe/Model_Trace"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 px-4 py-2 text-sm font-semibold text-white bg-cyan-600 hover:bg-cyan-500 rounded transition-colors"
            >
              View GitHub Repo
            </a>
          </div>

          {/* 2) Rcvr Protocol (Coming Soon) */}
          <div className="group rounded-lg overflow-hidden border border-neutral-800 bg-neutral-900 transition transform hover:scale-[1.02] hover:shadow-xl p-6">
            <h2 className="text-2xl font-bold mb-2">
              Recovr Protocol (Coming Soon)
            </h2>
            <p className="text-gray-200 mb-3">
              A universal asset discovery and consolidation solution to find
              lost, hidden, or forgotten tokens across multiple chains and
              seamlessly recover them into a single wallet.
            </p>
            <p className="text-gray-200 mb-3">
              By integrating bridging solutions and cross-chain indexing, users can
              reclaim stranded liquidity, track down overlooked balances, and unify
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
            <h2 className="text-2xl font-bold mb-2">Charity-Chain (Coming Soon)</h2>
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
                effects react to the beat of a live DJ in a virtual night club environment!
              </li>
              <li>
                <strong>Monetize Video Streaming</strong> – Stream through the most popular 
                platforms and earn $$$!
              </li>
              <li>
                <strong>Customizable Avatars</strong> – Fans can personalize
                their presence.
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
            <a
              href="https://github.com/Cryptolyfe/KRBYLAND"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 px-4 py-2 text-sm font-semibold text-white bg-cyan-600 hover:bg-cyan-500 rounded transition-colors"
            >
              View GitHub Repo
            </a>
          </div>

          {/* 6) Red Pepe Telegram Bot */}
          <div className="group rounded-lg overflow-hidden border border-neutral-800 bg-neutral-900 transition transform hover:scale-[1.02] hover:shadow-xl p-6">
            <h2 className="text-2xl font-bold mb-2">Red Pepe Telegram Bot</h2>
            <p className="text-gray-200 mb-3">
              A versatile Telegram-based trading and community engagement bot,
              purpose-built for Avalanche projects, from emerging tokens to established ecosystems.
            </p>
            <ul className="text-gray-200 mb-3 space-y-1">
              <li>
                • <strong>LFJ.gg Integration</strong> – Buy and sell tokens
                directly from Telegram using $AVAX.
              </li>
              <li>
                • <strong>Community Tipping</strong> – Instantly reward users
                with project-native tokens.
              </li>
              <li>
                • <strong>Rain Command</strong> – Distribute tokens to active
                community members in a single transaction.
              </li>
              <li>
                • <strong>NFT Minting</strong> – First-of-its-kind feature
                allowing NFT minting directly within Telegram.
              </li>
              <li>
                • <strong>Expandable</strong> – Regular updates ensure compatibility
                with evolving Avalanche projects.
              </li>
            </ul>
            <p className="text-gray-400 text-sm mb-4">
              The Red Pepe Telegram Bot redefines community engagement and
              decentralized trading, bringing seamless functionality to
              Avalanche-powered ecosystems.
            </p>
            <a
              href="https://github.com/0xODanny/Red_Pepe_TG_Bot.git"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 px-4 py-2 text-sm font-semibold text-white bg-cyan-600 hover:bg-cyan-500 rounded transition-colors"
            >
              View GitHub Repo
            </a>
          </div>
        </div>
      </section>

      {/* LARGE LOGO SECTION */}
      <section className="py-16 flex justify-center">
        <Image
          src="/images/copicat_t6.png"
          alt="Large CopiCat Logo"
          width={500}
          height={500}
          className="object-contain"
        />
      </section>
    </main>
  );
}
