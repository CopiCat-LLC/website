"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Audiowide } from "next/font/google";

const audiowide = Audiowide({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

/* ──────────────────────────────────────────────── */
/*  Main component                                 */
/* ──────────────────────────────────────────────── */
export default function Navbar() {
  const [open, setOpen] = useState(false);

  /* closes the drawer when user selects a link or backdrop */
  const close = () => setOpen(false);

  return (
    <>
      {/* ── Header bar — logo + hamburger ─────────── */}
      <div className="bg-white text-black border-b border-neutral-200">
        <div className="container mx-auto flex items-center justify-between px-4 py-2">
          <Brand />                                            {/* logo in header */}
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation"
            className="p-2 rounded focus:outline-none focus:ring-2 focus:ring-cyan-600"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* ── Dark backdrop ─────────────────────────── */}
      {open && (
        <div
          onClick={close}
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
        />
      )}

      {/* ── Compact drawer (auto‑height) ──────────── */}
      <aside
        className={`fixed top-4 right-4 w-56 bg-white text-black border border-neutral-200 shadow-lg rounded-lg z-50 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col items-center px-6 py-6 space-y-6">
          <Brand />                                            {/* logo IN drawer */}

          <nav className="flex flex-col items-center space-y-4">
            {navItems.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={close}
                className="text-lg hover:text-cyan-600 transition-colors"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
}

/* ── shared brand (logo + word‑mark) ───────────── */
function Brand() {
  return (
    <div className="flex items-center space-x-2">
      <Image
        src="/images/copicat_t21.png"
        alt="CopiCat Logo"
        width={40}
        height={40}
        priority
        className="spin-hover-infinite inline-block"
      />
      <span className={`${audiowide.className} text-xl font-bold rock-hover`}>
        CopiCat
      </span>
    </div>
  );
}

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];
