"use client"; // Only needed if you plan to use React hooks or client-side logic

import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-gradient-to-r from-gray-900 to-gray-800 text-white">
      {/* NAVIGATION (OPTIONAL) */}
      <header className="py-4 shadow-sm bg-gray-900">
        <div className="container mx-auto flex items-center justify-between px-4">
          {/* LOGO SECTION */}
          <div className="flex items-center space-x-2">
            {/* OPTIONAL: Replace '/logo.png' with your own logo */}
            <Image
              src="/images/6.svg"
              alt="CopiCat Logo"
              width={40}
              height={40}
              className="hidden sm:block"
            />
            <span className="text-xl font-bold">CopiCat</span>
          </div>
          {/* NAV LINKS */}
          <nav className="space-x-6">
            <Link href="/dashboard" className="hover:text-pink-500 transition-colors">
              Dashboard
            </Link>
            <Link href="/about" className="hover:text-pink-500 transition-colors">
              About
            </Link>
            <Link href="/contact" className="hover:text-pink-500 transition-colors">
              Contact
            </Link>
          </nav>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="flex flex-col items-center justify-center text-center px-4 pt-20 pb-16">
        {/* Hero Heading */}
        <h1 className="text-5xl font-bold mb-4">
          Blockchain &amp; AI Solutions
        </h1>
        {/* Hero Subheading */}
        <p className="max-w-2xl text-lg text-gray-300 mb-8">
          Revolutionize your business with CopiCat—cutting-edge blockchain, AI, and full-stack
          product development backed by Fortune 50 experience.
        </p>
        {/* CTA Button */}
        <Link
          href="/contact"
          className="inline-block rounded bg-pink-600 py-3 px-8 text-lg font-semibold text-white hover:bg-pink-700 transition-colors"
        >
          Get Started
        </Link>
      </section>

      {/* SERVICES SECTION */}
      <section className="py-16 px-4 bg-gray-900">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Our Expertise</h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-10">
            With a strong background in Fortune 50 companies, we deliver solutions that
            push the boundaries of innovation.
          </p>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* CARD 1 */}
            <div className="rounded bg-gray-800 p-6 text-left">
              <h3 className="text-xl font-semibold mb-2">
                Blockchain &amp; DApp Development
              </h3>
              <p className="text-gray-300">
                Build secure, decentralized applications on popular blockchains.
              </p>
            </div>
            {/* CARD 2 */}
            <div className="rounded bg-gray-800 p-6 text-left">
              <h3 className="text-xl font-semibold mb-2">Machine Learning</h3>
              <p className="text-gray-300">
                Leverage advanced AI models to gain insights and drive automation.
              </p>
            </div>
            {/* CARD 3 */}
            <div className="rounded bg-gray-800 p-6 text-left">
              <h3 className="text-xl font-semibold mb-2">Full-Stack Development</h3>
              <p className="text-gray-300">
                End-to-end web and mobile solutions using Next.js, React, Node.js, and more.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA / QUOTE SECTION (OPTIONAL) */}
      <section className="py-16 px-4 text-center">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold mb-4">Ready to Innovate?</h2>
          <p className="text-gray-300 max-w-xl mx-auto mb-8">
            Let's discuss your project and explore how CopiCat can help transform your business.
          </p>
          <Link
            href="/contact"
            className="inline-block rounded bg-pink-600 py-3 px-8 text-lg font-semibold text-white hover:bg-pink-700 transition-colors"
          >
            Schedule a Consultation
          </Link>
        </div>
      </section>

      {/* FOOTER SECTION */}
      <footer className="bg-gray-900 py-6">
        <div className="container mx-auto text-center text-sm text-gray-400">
          &copy; {new Date().getFullYear()} CopiCat. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
