
"use client";

import Image from "next/image";
import { Audiowide } from "next/font/google";

const audiowide = Audiowide({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const cardClass =
  "group rounded-lg overflow-hidden border border-neutral-800 bg-neutral-900 p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl";

const linkClass =
  "inline-block mt-2 rounded bg-cyan-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-cyan-500";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen w-full bg-gradient-to-b from-black to-blue-300 text-white">

      {/* HERO SECTION */}
      <section className="container mx-auto px-4 pt-16 pb-12 text-center">
        <h1
          className={`${audiowide.className} mb-4 text-4xl font-extrabold tracking-tight sm:text-5xl`}
        >
          Where Innovation Meets Reality
        </h1>

        <p className="mx-auto max-w-2xl text-lg text-gray-300">
          Forward-thinking blockchain &amp; Web3 initiatives that redefine
          innovation and real-world impact.
        </p>
      </section>

      {/* PROJECT CARDS SECTION */}
      <section className="container mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">

          {/* FEATURED PROJECT — JEXX GAMES */}
          <article className={`${cardClass} md:col-span-2`}>
            <h2 className="mb-3 text-2xl font-bold">
              Jexx.Games
            </h2>

            <p className="mb-4 text-gray-200">
              Jexx.Games is Copicat LLC’s gaming platform, bringing together
              retro-inspired arcade games, competitive challenges, and custom
              games created for brands, businesses, athletes, and creators.
              Built for desktop and mobile browsers, it gives players quick
              access to games and partners a new way to engage their communities.
            </p>

            <ul className="mb-4 list-disc list-inside space-y-3 text-gray-300">
              <li>
                <strong>Instant Browser Play:</strong> Enjoy arcade classics
                and original games on your phone, tablet, or computer—no
                download required.
              </li>

              <li>
                <strong>Play and Compete:</strong> Practice for free, chase
                personal bests, and climb game leaderboards and the 
                Arcade Rating. GamePass options expand access to ranked play,
                with Arena challenges and tournaments extending the competitive
                experience.
              </li>

              <li>
                <strong>Custom Branded Games:</strong> Turn a brand, personality,
                or campaign into a playable experience. Our growing partnership
                lineup includes Paris 6 and Balln, with more collaborations
                in development.
              </li>

              <li>
                <strong>Growing Beyond the Browser:</strong> Selected games
                are being prepared for standalone mobile releases, with
                App Store and Google Play distribution planned.
              </li>

              <li>
                <strong>Travel Connectivity:</strong> Our travel offering
                is evolving under Jexx World, building on existing eSIM
                services, with VPN services planned for a future release.
              </li>
            </ul>

            <a
              href="https://jexx.games/"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              Visit Jexx.Games
            </a>
          </article>

          {/* MODEL TRACE */}
          <article className={cardClass}>
            <h2 className="mb-2 text-2xl font-bold">
              Model Trace (Proof-of-Concept)
            </h2>

            <p className="mb-3 text-gray-200">
              Our on-chain registry POC immutably records every step of
              your ML workflow—from data fingerprinting through model
              versioning to inference logs.
            </p>

            <ul className="mb-4 list-disc list-inside space-y-1 text-gray-300">
              <li>
                <strong>Dataset Fingerprints:</strong> SHA-256 hashes of
                training sets stored on-chain.
              </li>
              <li>
                <strong>Version Control:</strong> Auto-incremented model
                versions with IPFS pointers.
              </li>
              <li>
                <strong>Inference Audit:</strong> Timestamped invocation
                records for every prediction.
              </li>
              <li>
                <strong>Cryptographic Guarantees:</strong> All entries signed
                by the deployer&apos;s key.
              </li>
            </ul>

            <p className="mb-4 text-sm text-gray-400">
              Next up: full on-chain governance proposals for model updates,
              and automated drift-detection oracles.
            </p>

            <a
              href="https://github.com/Cryptolyfe/Model_Trace"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              View GitHub Repo
            </a>
          </article>

          {/* RECOVR PROTOCOL */}
          <article className={cardClass}>
            <h2 className="mb-2 text-2xl font-bold">
              Recovr Protocol (Coming Soon)
            </h2>

            <p className="mb-3 text-gray-200">
              A universal asset discovery and consolidation solution to find
              lost, hidden, or forgotten tokens across multiple chains and
              seamlessly recover them into a single wallet.
            </p>

            <p className="mb-3 text-gray-200">
              By integrating bridging solutions and cross-chain indexing,
              users can reclaim stranded liquidity, track down overlooked
              balances, and unify their holdings under advanced security
              safeguards.
            </p>

            <p className="text-sm text-gray-400">
              Future enhancements include social recovery, gas abstraction,
              and multi-chain bridging for a truly seamless experience.
            </p>
          </article>

          {/* INFCOIN */}
          <article className={cardClass}>
            <h2 className="mb-2 text-2xl font-bold">
              INFCoin (Inflation-Adjusted ERC-20 Token)
            </h2>

            <p className="mb-4 text-sm font-medium text-cyan-400">
              A concept predating Coinbase’s “flat coin” announcement
            </p>

            <p className="mb-3 text-gray-200">
              INFCoin dynamically adjusts holder balances based on real-world
              inflation data, aiming to maintain stable purchasing power.
              Leveraging ERC-20 standards and OpenZeppelin contracts, it
              showcases how tokenomics can react to economic conditions.
            </p>

            <ul className="mb-3 list-disc list-inside space-y-1 text-gray-300">
              <li>
                <strong>Adaptive Inflation Hedging:</strong> Balances evolve
                with monthly CPI updates.
              </li>
              <li>
                <strong>Oracle-Ready:</strong> Potential to automate CPI data
                via Chainlink.
              </li>
              <li>
                <strong>OpenZeppelin Standard:</strong> Ensures compatibility
                with wallets and DeFi protocols.
              </li>
            </ul>

            <p className="mb-4 text-sm text-gray-400">
              Explore further improvements like governance mechanisms,
              advanced inflation triggers, and more rigorous testing for
              deflation scenarios.
            </p>

            <a
              href="https://github.com/Cryptolyfe/Inflation_Rate_Coin"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              View GitHub Repo
            </a>
          </article>

          {/* CHARITY CHAIN */}
          <article className={cardClass}>
            <h2 className="mb-2 text-2xl font-bold">
              Charity-Chain (Coming Soon)
            </h2>

            <p className="mb-3 text-gray-200">
              A blockchain-based donation platform designed to bring full
              transparency and accountability to charitable giving.
            </p>

            <ul className="mb-3 list-disc list-inside space-y-1 text-gray-300">
              <li>
                <strong>Secure Smart Contracts:</strong> Automates fund
                distribution for verified charities.
              </li>
              <li>
                <strong>Real-Time Audit Trails:</strong> Enables anyone to
                view transaction histories.
              </li>
              <li>
                <strong>Open Data:</strong> Encourages transparency and
                mitigates misuse of donated funds.
              </li>
            </ul>

            <p className="text-sm text-gray-400">
              Charity Chain aims to revolutionize the nonprofit sector by
              boosting donor confidence and improving accountability worldwide.
            </p>
          </article>

          {/* KRBYLAND */}
          <article className={cardClass}>
            <h2 className="mb-2 text-2xl font-bold">
              KRBYLAND
            </h2>

            <p className="mb-3 text-gray-200">
              An immersive metaverse venue crafted for interactive concerts
              and DJ sets, syncing MIDI and live audio with dynamic visuals.
            </p>

            <ul className="mb-3 list-disc list-inside space-y-1 text-gray-300">
              <li>
                <strong>Audio &amp; MIDI Sync:</strong> Stage lighting and
                effects react to the beat of a live DJ in a virtual nightclub
                environment.
              </li>
              <li>
                <strong>Monetize Video Streaming:</strong> Stream through
                popular platforms and earn revenue.
              </li>
              <li>
                <strong>Customizable Avatars:</strong> Fans can personalize
                their presence.
              </li>
              <li>
                <strong>Live Social Engagement:</strong> Chat, voice, and
                interactive emotes replicate a true concert vibe.
              </li>
            </ul>

            <p className="mb-4 text-sm text-gray-400">
              KRBYLAND transforms music shows into collaborative art,
              uniting artists and audiences globally in an electrifying
              virtual world.
            </p>

            <a
              href="https://github.com/Cryptolyfe/KRBYLAND"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              View GitHub Repo
            </a>
          </article>

          {/* RED PEPE TELEGRAM BOT */}
          <article className={cardClass}>
            <h2 className="mb-2 text-2xl font-bold">
              Red Pepe Telegram Bot
            </h2>

            <p className="mb-3 text-gray-200">
              A versatile Telegram-based trading and community engagement bot,
              purpose-built for Avalanche projects, from emerging tokens to
              established ecosystems.
            </p>

            <ul className="mb-3 list-disc list-inside space-y-1 text-gray-200">
              <li>
                <strong>LFJ.gg Integration:</strong> Buy and sell tokens
                directly from Telegram using $AVAX.
              </li>
              <li>
                <strong>Community Tipping:</strong> Instantly reward users
                with project-native tokens.
              </li>
              <li>
                <strong>Rain Command:</strong> Distribute tokens to active
                community members in a single transaction.
              </li>
              <li>
                <strong>NFT Minting:</strong> NFT minting directly within
                Telegram.
              </li>
              <li>
                <strong>Expandable:</strong> Regular updates ensure
                compatibility with evolving Avalanche projects.
              </li>
            </ul>

            <p className="mb-4 text-sm text-gray-400">
              The Red Pepe Telegram Bot redefines community engagement and
              decentralized trading, bringing seamless functionality to
              Avalanche-powered ecosystems.
            </p>

            <a
              href="https://github.com/0xODanny/Red_Pepe_TG_Bot.git"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              View GitHub Repo
            </a>
          </article>

        </div>
      </section>

      {/* LARGE LOGO SECTION */}
      <section className="flex justify-center px-4 py-16">
        <Image
          src="/images/copicat_t6.png"
          alt="Large CopiCat Logo"
          width={500}
          height={500}
          priority={false}
          className="h-auto max-w-full object-contain"
        />
      </section>

    </main>
  );
}
