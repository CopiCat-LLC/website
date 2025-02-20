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

export default function ContactPage() {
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
          Get in Touch
        </h1>
        <p className="text-gray-300 max-w-xl mx-auto text-lg mb-8">
          Have questions or need a custom solution? We’d love to hear from you.
          Reach out through any of the methods below.
        </p>
      </section>

      {/* CONTACT INFO & FORM */}
      <section className="container mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* LEFT COLUMN: Contact Info */}
          <div className="bg-neutral-900 rounded p-6 text-white border border-neutral-800 shadow-md">
            <h2 className={`text-2xl font-bold mb-4 ${audiowide.className}`}>
              Contact Information
            </h2>
            <p className="text-gray-300 mb-3">
              <strong>Email:</strong> <em>placeholder@example.com</em>
            </p>
            <p className="text-gray-300 mb-3">
              <strong>Phone:</strong> <em>(XXX) XXX-XXXX</em>
            </p>
            <p className="text-gray-300 mb-3">
              <strong>Address:</strong> <em>123 CopiCat Ave, Metaverse City</em>
            </p>
            <p className="text-gray-400 text-sm">
              Feel free to email us with any inquiries regarding blockchain, AI,
              or custom solutions. We look forward to collaborating!
            </p>
          </div>

          {/* RIGHT COLUMN: Simple Contact Form */}
          <div className="bg-neutral-900 rounded p-6 text-white border border-neutral-800 shadow-md">
            <h2 className={`text-2xl font-bold mb-4 ${audiowide.className}`}>
              Send a Message
            </h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                // Placeholder for your form submission logic
                alert("Form submitted!");
              }}
              className="space-y-4"
            >
              <div>
                <label className="block mb-1 text-gray-300" htmlFor="name">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full px-3 py-2 rounded bg-black border border-neutral-700 text-white focus:outline-none focus:border-cyan-500"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label className="block mb-1 text-gray-300" htmlFor="email">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full px-3 py-2 rounded bg-black border border-neutral-700 text-white focus:outline-none focus:border-cyan-500"
                  placeholder="Your Email"
                />
              </div>
              <div>
                <label className="block mb-1 text-gray-300" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="w-full px-3 py-2 rounded bg-black border border-neutral-700 text-white focus:outline-none focus:border-cyan-500"
                  placeholder="How can we help?"
                ></textarea>
              </div>
              <button
                type="submit"
                className="bg-cyan-600 hover:bg-indigo-600 text-white px-4 py-2 rounded transition-colors"
              >
                Send
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* IMAGE SECTION AT THE BOTTOM */}
      <section className="py-16 flex justify-center">
        <Image
          src="/images/copicat_t14.png" // <-- Replace with your actual image file
          alt="Contact Page Illustration"
          width={600}
          height={400}
          className="object-contain"
        />
      </section>
    </main>
  );
}
