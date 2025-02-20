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

// Same font setup as other pages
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
              <h3
                className={`text-lg font-semibold mb-2 ${staatliches.className}`}
              >
                Blockchain <br /> &amp; <br /> Decentralized Applications
              </h3>
              <p className={`text-gray-300 ${vt323.className}`}>
                Build secure, decentralized applications on popular blockchains.
              </p>
            </div>

            {/* CARD 2: Machine Learning */}
            <div className="rounded bg-black p-6 text-center border border-neutral-800">
              <h3
                className={`text-lg font-semibold mb-2 ${staatliches.className}`}
              >
                Machine Learning <br /> &amp; <br /> Generative AI
              </h3>
              <p className={`text-gray-300 ${vt323.className}`}>
                Leverage advanced AI models to gain insights and drive
                automation.
              </p>
            </div>

            {/* CARD 3: Full-Stack Dev & Production */}
            <div className="rounded bg-black p-6 text-center border border-neutral-800">
              <h3
                className={`text-lg font-semibold mb-2 ${staatliches.className}`}
              >
                Full-Stack Development <br /> &amp; <br /> Production
              </h3>
              <p className={`text-gray-300 ${vt323.className} mb-2`}>
                From concept to containerization, ensuring robust performance
                and reliability:
              </p>
              <ul className="list-disc list-inside text-gray-300 mb-3 text-base">
                {/* Insert bullet points here if needed */}
              </ul>
              <p className={`text-gray-300 ${vt323.className}`}>
                Scale applications seamlessly with modern DevOps practices.
              </p>
            </div>

            {/* CARD 4: Technology Consulting */}
            <div className="rounded bg-black p-6 text-center border border-neutral-800">
              <h3
                className={`text-lg font-semibold mb-2 ${staatliches.className}`}
              >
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
    </main>
  );
}
