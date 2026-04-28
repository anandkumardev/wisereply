"use client";

import { useState } from "react";
import { Check, ChevronDown, Sparkles, Zap, Shield, ArrowRight } from "lucide-react";
import Link from "next/link";
import { LogoDark } from "../shared/logo";

export function Pricing() {
  const [yearly, setYearly] = useState(true);

  const monthlyPrice = 12;
  const yearlyPrice = 99;
  const yearlyMonthly = Math.round(yearlyPrice / 12);
  const savings = monthlyPrice * 12 - yearlyPrice;

  const freeFeatures = [
    "5 replies/day",
    "Email and text mode",
    "All tones and intents",
    "Save upto 10 replies",
    "English replies only",
    "Basic generation speed",
  ];

  const proFeatures = [
    "Unlimited replies",
    "Email and text mode",
    "All tones and intents",
    "Save unlimited replies",
    "Multilingual replies (50+ languages)",
    "Faster generation speed",
    "Early access to new features",
    "Priority email support",
  ];

  return (
    <section id="pricing" className="bg-white py-28 px-4 sm:px-8 relative overflow-hidden">

      <div className="relative max-w-5xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest">Pricing</span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mt-4 mb-3">
            Simple pricing.
          </h2>
          <p className="text-sm text-gray-500 max-w-xs mx-auto">No hidden fees. No surprises.</p>
        </div>

        {/* Toggle */}
        <div className="flex justify-center mb-12">
          <div className="relative flex bg-gray-100 rounded-full p-1 gap-1">
            <button
              onClick={() => setYearly(false)}
              className={`relative z-10 px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                !yearly ? "bg-white text-gray-900 shadow-sm" : "text-gray-500"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={`relative z-10 px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 flex items-center gap-2 ${
                yearly ? "bg-white text-gray-900 shadow-sm" : "text-gray-500"
              }`}
            >
              Yearly
              <span className="text-[10px] font-bold bg-emerald-100 text-emerald-600 px-1.5 py-0.5 rounded-full">
                −30%
              </span>
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 items-stretch gap-0 rounded-3xl overflow-hidden border border-gray-200 shadow-xl shadow-gray-100">

          {/* FREE */}
          <div className="bg-white p-10 flex flex-col border-r border-gray-200">

            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-sm font-bold text-gray-400 uppercase tracking-[0.15em] mb-1">Free</p>
                <p className="text-xs text-gray-400">Great for trying it out.</p>
              </div>
              <div className="w-10 h-10 rounded-2xl bg-gray-100 border border-gray-200 flex items-center justify-center">
                <span className="text-lg">🌱</span>
              </div>
            </div>

            <div className="mb-8">
              <div className="flex items-start gap-1">
                <span className="text-2xl text-gray-400 font-light mt-2">$</span>
                <span className="text-7xl font-bold text-gray-900 leading-none tracking-tighter">0</span>
              </div>
              <p className="text-sm text-gray-400 mt-2">Free forever</p>
            </div>

            <div className="h-px bg-gray-100 mb-7" />

            <ul className="space-y-4 flex-1 mb-10">
              {freeFeatures.map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <Check className="size-4 text-gray-400 shrink-0" />
                  <span className="text-sm text-gray-500">{f}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/signup"
              className="group flex items-center justify-between w-full px-5 py-3.5 rounded-2xl border border-gray-200 text-sm font-medium text-gray-700  hover:text-gray-900 transition-all duration-200"
            >
              Try it free
              <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </div>

          {/* PRO */}
          <div className="bg-neutral-900 p-10 flex flex-col relative overflow-hidden">

            {/* Glow blobs */}
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/[0.03] rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-emerald-500/[0.05] rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between mb-8 relative">
              <div>
                <p className="text-sm font-bold text-gray-500 uppercase tracking-[0.15em] mb-1">Pro</p>
                <p className="text-xs text-gray-500">For people who reply a lot.</p>
              </div>
              <div className="flex items-center gap-1.5 bg-amber-400/10 border border-amber-400/20 px-3 py-1.5 rounded-full">
                <Zap className="size-3 text-amber-400 fill-amber-400" />
                <span className="text-[10px] font-bold text-amber-300 uppercase tracking-wide">Popular</span>
              </div>
            </div>

            <div className="mb-8 relative">
              {yearly ? (
                <>
                  <div className="flex items-start gap-1">
                    <span className="text-2xl text-gray-600 font-light mt-2">$</span>
                    <span className="text-7xl font-bold text-white leading-none tracking-tighter">{yearlyMonthly}</span>
                    <span className="text-sm text-gray-600 self-end mb-2 ml-0.5">/ mo</span>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs text-gray-500">Billed ${yearlyPrice}/year</span>
                    <span className="text-[10px] font-bold bg-emerald-500/15 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/20">
                      Save ${savings}
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-start gap-1">
                    <span className="text-2xl text-gray-600 font-light mt-2">$</span>
                    <span className="text-7xl font-bold text-white leading-none tracking-tighter">{monthlyPrice}</span>
                    <span className="text-sm text-gray-600 self-end mb-2 ml-0.5">/ mo</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Or{" "}
                    <button onClick={() => setYearly(true)} className="text-emerald-400 font-semibold underline underline-offset-2 cursor-pointer">
                      ${yearlyMonthly}/mo
                    </button>
                    {" "}billed yearly
                  </p>
                </>
              )}
            </div>

            <div className="h-px bg-white/10 mb-7 relative" />

            <ul className="space-y-4 flex-1 mb-10 relative">
              {proFeatures.map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center shrink-0">
                    <Check className="size-3 text-emerald-400" />
                  </div>
                  <span className="text-sm text-gray-300">{f}</span>
                </li>
              ))}
            </ul>

            <div className="relative space-y-3">
              <Link
                href="/signup"
                className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl text-sm font-medium bg-white text-neutral-900 hover:bg-gray-100 hover:scale-102 transition-all duration-100"
              >
                <Sparkles className="size-3.5" />
                Start with Pro
              </Link>
              <p className="flex items-center justify-center gap-1.5 text-[11px] text-gray-500">
                <Shield className="size-3" />
                7-day money-back guarantee
              </p>
            </div>
          </div>
        </div>

        {/* Trust strip */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 mt-8">
          {["No card needed", "Cancel anytime", "Instant access"].map((t) => (
            <span key={t} className="flex items-center gap-1.5 text-xs text-gray-400">
              <span className="w-1 h-1 rounded-full bg-gray-300" />
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FAQ() {
  const items = [
    {
      q: "Do you store my emails?",
      a: "No. We don't store your emails or any input you type. Your data never touches our servers beyond generating the reply.",
    },
    {
      q: "Is this fully AI generated?",
      a: "The replies are AI-assisted. You always control the tone and intent. Think of it as a smart first draft, not a replacement for your judgment.",
    },
    {
      q: "Can I use my own text instead of an email?",
      a: "Absolutely. Switch to text mode and type whatever you want to say. WiseReply will clean it up and make it send-ready.",
    },
    {
      q: "What happens when I hit the free limit?",
      a: "You'll see a friendly message. Your limit resets daily. Or upgrade to Pro for unlimited replies.",
    },
  ];

  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-gray-50 py-28 px-5 sm:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest">Questions</span>
          <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mt-4">Good questions.</h2>
        </div>

        <div className="space-y-3">
          {items.map((item, i) => (
            <div key={i} className="border border-gray-200 bg-white rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 transition"
                aria-expanded={open === i}
              >
                <span className="text-sm font-medium text-gray-900">{item.q}</span>
                <ChevronDown className={`size-4 text-gray-400 shrink-0 transition-transform duration-200 ${open === i ? "rotate-180" : ""}`} />
              </button>
              {open === i && (
                <div className="px-5 pb-5 text-sm text-gray-500 leading-relaxed border-t border-gray-100 pt-3">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className="bg-neutral-900 py-28 px-5 sm:px-8">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-semibold text-white mb-4 leading-tight">
          Start writing better replies today.
        </h2>
        <p className="text-gray-400 text-base mb-10">
          No credit card needed. Free to start. Takes 30 seconds.
        </p>
        <Link
          href="/signup"
          className="inline-flex items-center gap-2 bg-white text-neutral-900 font-semibold px-7 py-3.5 rounded-xl hover:bg-gray-100 hover:scale-105 transition-all duration-100 shadow-sm text-sm"
        >
          <Sparkles className="size-4" />
          Try WiseReply free
        </Link>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-neutral-900 border-t border-white/5 px-5 sm:px-8 py-10">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center sm:items-start gap-1.5">
        <LogoDark/>
          <p className="text-xs text-gray-400">Write better replies. Faster.</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5">
          <Link href="/pricing" className="text-xs text-gray-400 hover:text-gray-300 transition">Pricing</Link>
          <Link href="/privacy" className="text-xs text-gray-400 hover:text-gray-300 transition">Privacy</Link>
          <Link href="/terms" className="text-xs text-gray-400 hover:text-gray-300 transition">Terms</Link>
          <Link href="/refund" className="text-xs text-gray-400 hover:text-gray-300 transition">Reund Policy</Link>
        </div>

        <p className="text-xs text-gray-400">© {new Date().getFullYear()} WiseReply.</p>
      </div>
    </footer>
  );
}