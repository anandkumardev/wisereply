"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Logo, LogoDark } from "../shared/logo";

interface LegalLayoutProps {
  children: React.ReactNode;
  activePage: "privacy" | "terms" | "refund";
}

export function LegalLayout({ children, activePage }: LegalLayoutProps) {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Home",    href: "/"         },
     { label: "Pricing", href: "/pricing"  },
    { label: "Privacy", href: "/privacy"  },
    { label: "Terms",   href: "/terms"    },
     { label: "Refund",   href: "/refund"    },
  ];

  return (
    <main className="min-h-screen bg-white flex flex-col">

      {/* Navbar */}
      <header className="h-15 border-b border-gray-100 bg-white/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-full flex items-center justify-between relative">

          {/* Left — Logo (always visible) */}
          <Logo/>

          {/* Center — Desktop links */}
          <nav className="hidden md:flex items-center gap-6 absolute left-1/2 -translate-x-1/2">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`text-sm  transition ${
                  activePage === l.label.toLowerCase()
                    ? "font-medium text-gray-900"
                    : "text-gray-500 hover:text-gray-900"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Right — Desktop CTA + Mobile hamburger */}
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden md:inline-flex text-sm font-medium bg-neutral-900 text-white px-5 py-2 rounded-lg hover:bg-neutral-700 transition"
            >
              Login
            </Link>

            {/* Hamburger */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden p-2 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 transition"
              aria-label="Toggle menu"
            >
              {open ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>

          {/* Mobile dropdown */}
          {open && (
            <div className="absolute top-17 right-4 w-52 bg-white backdrop-blur-md border border-gray-200 rounded-xl shadow-lg p-4 space-y-3 z-50 md:hidden">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`block text-center text-sm py-1 transition ${
                    activePage === l.label.toLowerCase()
                      ? "font-medium text-gray-900"
                      : "text-gray-500 hover:text-gray-900"
                  }`}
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

      {/* Page content */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-8 py-16">
        {children}
      </div>

      {/* Footer */}
      <footer className="bg-neutral-900 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:grid sm:grid-cols-3 items-center  gap-6">

          {/* Logo */}
           <div className="flex flex-col items-center sm:items-start gap-1.5">
          <LogoDark/>
          <p className="text-xs text-gray-400">Write better replies. Faster.</p>
        </div>

          {/* Links */}
          <nav className="flex items-center justify-center gap-5">
            <Link href="/pricing" className="text-xs text-gray-400 hover:text-gray-200 transition">Pricing</Link>
            <Link href="/privacy" className="text-xs text-gray-400 hover:text-gray-200 transition">Privacy</Link>
            <Link href="/terms" className="text-xs text-gray-400 hover:text-gray-200 transition">Terms</Link>
            <Link href="/refund" className="text-xs text-gray-400 hover:text-gray-200 transition">Reund Policy</Link>
          </nav>

          {/* Copyright */}
          <p className="text-xs text-gray-400 sm:text-right">
            © {new Date().getFullYear()} WiseReply.
          </p>
        </div>
      </footer>
    </main>
  );
}