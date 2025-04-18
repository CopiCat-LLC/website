"use client";

import Image from "next/image";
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

export default function AboutPage() {
  return (
    <main
      className={`
        min-h-screen
        w-full
        bg-gradient-to-b
        from-black
        to-blue-300
        text-white
        ${spaceMono.className}
      `}
    >
      <section className="container mx-auto px-4 py-16 text-center">
        <h1
          className={`text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 ${audiowide.className}`}
        >
          About CopiCat
        </h1>
        <p className="text-gray-300 max-w-3xl mx-auto text-lg mb-8">
          CopiCat is dedicated to driving innovation across blockchain, AI, and
          next-generation technologies. With a passion for decentralized solutions
          and a deep respect for data-driven development, we aim to bridge
          real-world applications with cutting-edge research.
        </p>
      </section>

      {/* ABOUT CONTENT */}
      <section className="container mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* LEFT CONTENT: MISSION / TEXT */}
          <div>
            <h2 className={`text-3xl font-bold mb-4 ${audiowide.className}`}>
              Our Mission
            </h2>
            <p className="text-gray-200 mb-4">
              We believe that the fusion of blockchain and AI can empower
              individuals and businesses to achieve new levels of efficiency,
              security, and creativity. Our mission is to explore these
              intersections and deliver robust solutions that reflect the
              future of global digital transformation.
            </p>
            <p className="text-gray-200 mb-4">
              From decentralized finance to immersive experiences, CopiCat
              stands at the forefront of technology, championing innovation
              and offering a unique perspective shaped by hands-on experience
              in Fortune 500 and startup environments alike.
            </p>
            <p className="text-gray-300">
              Founded on principles of curiosity, collaboration, and
              transparency, our team continuously seeks new challenges—be it
              building a universal Recovery Protocol for lost assets or
              enabling real-time AI-driven analytics across blockchain ecosystems.
            </p>
          </div>

          {/* RIGHT CONTENT: OPTIONAL IMAGE */}
          <div className="flex justify-center">
            <Image
              src="/images/copicat_t2.png"
              alt="About CopiCat Hero"
              width={500}
              height={400}
              className="object-cover rounded shadow-lg"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
