"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "../shared/logo";
import Link from 'next/link';

export function Navbar() {
  
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
     { label: "How It Works", href: "#how-it-works" },
    { label: "Features", href: "#features" },
    { label: "Pricing",  href: "#pricing"  },
    { label: "FAQ",      href: "#faq"      },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md border-b border-gray-100"
          : "bg-white/70 backdrop-blur-md border-b border-gray-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-15 flex items-center justify-between relative">

        {/* Logo */}
        <Logo/>

        {/* Desktop nav links */}
        <nav className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-gray-500 hover:text-gray-900 transition-colors duration-150"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <Link
          href="/login"
          className="hidden md:inline-flex items-center gap-1.5 bg-neutral-900 text-white text-sm font-medium px-5 py-2 rounded-lg hover:bg-neutral-700 transition-all duration-150"
        >
          Login
        </Link>

        {/* Mobile hamburger — matches dashboard style */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition"
          aria-label="Toggle menu"
        >
          {open ? <X size={16} /> : <Menu size={16} />}
        </button>

        {/* Mobile dropdown — matches dashboard absolute dropdown */}
        {open && (
          <div className="absolute top-17 right-4 w-56 bg-white border border-gray-200 rounded-xl shadow-lg p-4 space-y-3 z-50">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block text-sm text-gray-600 text-center hover:text-gray-900 py-1 transition"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center w-full text-sm font-medium bg-neutral-900 text-white px-3 py-2 rounded-lg hover:bg-neutral-700 transition"
            >
              Login
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}