"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { Check, ArrowRight, Sparkles, Zap, Shield, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { openPaddleCheckout } from "@/components/providers/paddle-provider";
import { useToast } from "@/components/ui/toast";

export type PricingUser =
  | { state: "guest" }
  | { state: "free" }
  | { state: "pro"; billing: "monthly" | "yearly"; renewsAt: string };

interface PricingCardsProps {
  user: PricingUser;
}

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

const MONTHLY_PRICE = 12;
const YEARLY_PRICE = 99;
const YEARLY_MONTHLY = Math.round(YEARLY_PRICE / 12);
const SAVINGS = MONTHLY_PRICE * 12 - YEARLY_PRICE;

export function PricingCards({ user }: PricingCardsProps) {
  const [yearly, setYearly] = useState(true);
  const [loading, setLoading] = useState(false);
  const { error: toastError, success } = useToast();
  const router = useRouter();

  const isPro = user.state === "pro";
  const isFree = user.state === "free";
  const isGuest = user.state === "guest";

const handleUpgrade = async () => {
  if (loading || isPro) return;

  if (isGuest) {
    router.push("/signup");
    return;
  }

  setLoading(true);

  try {
    const { createClient } = await import("@/lib/supabase/client");
    const supabase = createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    // no user
    if (!user) {
      toastError("Please login to continue");
      router.push("/login");
      setLoading(false);
      return;
    }

    // Paddle not ready
    if (!window.Paddle) {
      toastError("Payment system loading... try again");
      setLoading(false);
      return;
    }

    const priceId = yearly
      ? process.env.NEXT_PUBLIC_PADDLE_PRICE_ID_YEARLY!
      : process.env.NEXT_PUBLIC_PADDLE_PRICE_ID_MONTHLY!;

    openPaddleCheckout({
      priceId,
      email: user.email!,
      userId: user.id,
      plan: yearly ? "yearly" : "monthly",
    });

    //DO NOT setLoading(false)

  } catch (err) {
    console.error(err);
    toastError("Failed to start checkout");
    setLoading(false);
  }
};

useEffect(() => {
  const handleClosed = () => {
    setLoading(false);
    toastError("Checkout canceled");
  };

  window.addEventListener("paddle-closed", handleClosed);

  return () => {
    window.removeEventListener("paddle-closed", handleClosed);
  };
}, []);

  const renewDate = isPro
    ? new Date((user as { renewsAt: string }).renewsAt).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : null;

  return (
    <div className="w-full">

      {/* Toggle — hidden if already pro */}
      {!isPro && (
        <div className="flex justify-center mb-10">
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
      )}

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 items-stretch gap-0 rounded-3xl overflow-hidden border border-gray-200 shadow-xl shadow-gray-100">

        {/* FREE CARD */}
        <div className={`bg-white p-10 flex flex-col border-r border-gray-200 ${isPro ? "opacity-60" : ""}`}>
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

          {isGuest && (
            <Link
              href="/signup"
              className="group flex items-center justify-between w-full px-5 py-3.5 rounded-2xl border border-gray-200 text-sm font-medium text-gray-700 hover:text-gray-900 hover:border-gray-400 transition-all duration-200"
            >
              Get started free
              <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          )}
          {isFree && (
            <div className="flex items-center justify-center gap-2 w-full px-5 py-3.5 rounded-2xl border border-gray-200 bg-gray-50 text-sm font-medium text-gray-400">
              Your current plan
            </div>
          )}
          {isPro && (
            <div className="flex items-center justify-center gap-2 w-full px-5 py-3.5 rounded-2xl border border-gray-100 text-sm text-gray-300">
              Included in Pro
            </div>
          )}
        </div>

        {/* PRO CARD */}
        <div className="bg-neutral-900 p-10 flex flex-col relative overflow-hidden">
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

          {/* Price */}
          <div className="mb-8 relative">
            {isPro ? (
              <>
                <div className="flex items-start gap-1">
                  <span className="text-2xl text-gray-600 font-light mt-2">$</span>
                  <span className="text-7xl font-bold text-white leading-none tracking-tighter">
                    {(user as { billing: string }).billing === "yearly" ? YEARLY_MONTHLY : MONTHLY_PRICE}
                  </span>
                  <span className="text-sm text-gray-600 self-end mb-2 ml-0.5">/ mo</span>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  {(user as { billing: string }).billing === "yearly"
                    ? `Billed $${YEARLY_PRICE}/year`
                    : "Billed monthly"}
                </p>
              </>
            ) : yearly ? (
              <>
                <div className="flex items-start gap-1">
                  <span className="text-2xl text-gray-600 font-light mt-2">$</span>
                  <span className="text-7xl font-bold text-white leading-none tracking-tighter">{YEARLY_MONTHLY}</span>
                  <span className="text-sm text-gray-600 self-end mb-2 ml-0.5">/ mo</span>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs text-gray-500">Billed ${YEARLY_PRICE}/year</span>
                  <span className="text-[10px] font-bold bg-emerald-500/15 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    Save ${SAVINGS}
                  </span>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-start gap-1">
                  <span className="text-2xl text-gray-600 font-light mt-2">$</span>
                  <span className="text-7xl font-bold text-white leading-none tracking-tighter">{MONTHLY_PRICE}</span>
                  <span className="text-sm text-gray-600 self-end mb-2 ml-0.5">/ mo</span>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Or{" "}
                  <button onClick={() => setYearly(true)} className="text-emerald-400 font-semibold underline underline-offset-2">
                    ${YEARLY_MONTHLY}/mo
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

          {/* Pro CTA */}
          <div className="relative space-y-3">
            {isPro ? (
              <>
                <div className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl text-sm font-medium bg-emerald-500/15 border border-emerald-500/25 text-emerald-400">
                  You're on Pro
                </div>
                {renewDate && (
                  <p className="flex items-center justify-center gap-1.5 text-[11px] text-gray-600">
                    Renews {renewDate}
                  </p>
                )}
              </>
            ) : (
              <>
                <button
                  onClick={handleUpgrade}
                  disabled={loading}
                  className="flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl text-sm font-medium bg-white text-neutral-900 hover:bg-gray-100 active:scale-[0.98] transition-all duration-150 disabled:opacity-60"
                >
                  {loading ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <Sparkles className="size-3.5" />
                  )}
                  {loading ? "opening checkout..." : isGuest ? "Start with Pro" : "Upgrade to Pro"}
                </button>
                <p className="flex items-center justify-center gap-1.5 text-[11px] text-gray-500">
                  <Shield className="size-3" />
                  7-day money-back guarantee
                </p>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Trust strip */}
      {!isPro && (
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 mt-8">
          {["No card needed", "Cancel anytime", "Instant access"].map((t) => (
            <span key={t} className="flex items-center gap-1.5 text-xs text-gray-400">
              <span className="w-1 h-1 rounded-full bg-gray-300" />
              {t}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}