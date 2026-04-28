// app/(dashboard)/subscription/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import axios from "axios";
import {
  Sparkles,
  Zap,
  Shield,
  Check,
  Loader2,
  CalendarDays,
  CreditCard,
  AlertCircle,
  RefreshCw,
  Clock,
} from "lucide-react";
import { useToast } from "@/components/ui/toast";
import { useUsage } from "@/context/usage-context";
import { useSubscription } from "@/hooks/use-subscription";
import { openPaddleCheckout } from "@/components/providers/paddle-provider";
import type { BillingInterval } from "@/lib/paddle/types";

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
export default function SubscriptionPage() {
  const { sub, loading, refresh } = useSubscription();
  const [upgrading, setUpgrading] = useState(false);
  const [portalLoading, setPortalLoading] = useState(false);
  const [selectedBilling, setSelectedBilling] =
    useState<BillingInterval>("yearly");
  const { error: toastError, success } = useToast();
  const { refresh: refreshUsage } = useUsage();
  const searchParams = useSearchParams();

  useEffect(() => {
    const payment = searchParams.get("payment");

    if (payment === "success") {
      success("Upgrade successful! Welcome to Pro 🎉");

      // URL clean
      const url = new URL(window.location.href);
      url.searchParams.delete("payment");
      window.history.replaceState({}, "", url.toString());
    }

    if (payment === "failed") {
      toastError("Payment failed. Please try again.");

      // URL clean
      const url = new URL(window.location.href);
      url.searchParams.delete("payment");
      window.history.replaceState({}, "", url.toString());
    }
  }, [searchParams]);

  useEffect(() => {
    const handleClosed = () => {
      setUpgrading(false); //  reset loading
      toastError("Checkout canceled")
    };

    window.addEventListener("paddle-closed", handleClosed);

    return () => {
      window.removeEventListener("paddle-closed", handleClosed);
    };
  }, []);

  const handleUpgrade = async () => {
    if (upgrading) return; //prevent double click

    // Safety: get user email from Supabase client
    setUpgrading(true);
    try {
      const { createClient } = await import("@/lib/supabase/client");
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        toastError("Please sign in first.");
        setUpgrading(false);
        return;
      }

      // Paddle not ready
      if (!window.Paddle) {
        toastError("Payment system loading... try again");
        setUpgrading(false);
        return;
      }

      const priceId =
        selectedBilling === "yearly"
          ? process.env.NEXT_PUBLIC_PADDLE_PRICE_ID_YEARLY!
          : process.env.NEXT_PUBLIC_PADDLE_PRICE_ID_MONTHLY!;

      openPaddleCheckout({
        priceId,
        email: user.email!,
        userId: user.id,
        plan: selectedBilling,
      });
    } catch (err) {
      console.error(err);
      toastError("Failed to open checkout. Please try again.");
      setUpgrading(false);
    }
  };

  const handlePortal = async () => {
    try {
      setPortalLoading(true);

      const res = await fetch("/api/paddle/portal", {
        method: "POST",
      });

      const data = await res.json();

      if (!res.ok || !data.url) {
        throw new Error(data.error || "Failed to open billing portal");
      }

      window.location.href = data.url;
    } catch (err: any) {
      console.error(err);
      toastError(err.message || "Failed to open billing portal.");
    } finally {
      setPortalLoading(false);
    }
  };

  const handleRefresh = async () => {
    await refresh();
    await refreshUsage();
    success("Subscription refreshed.");
  };

  const isPro = sub.plan === "pro";
  const isActive = sub.status === "active";
  const isCanceled = sub.status === "canceled";
  const isPastDue = sub.status === "past_due";
  const isPaused = sub.status === "paused";
  const isScheduledCancel = isPro && !!sub.cancel_at;

  const renewDate = sub.renews_at
    ? new Date(sub.renews_at).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : null;

  const cancelDate = sub.cancel_at
    ? new Date(sub.cancel_at).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : null;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <Loader2 className="size-4 animate-spin" />
          Loading subscription…
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Subscription</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Manage your plan and billing
          </p>
        </div>
        <button
          onClick={handleRefresh}
          className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-gray-700 border border-gray-200 px-2.5 py-1.5 rounded-lg hover:bg-gray-50 transition"
        >
          <RefreshCw className="size-3" />
          Refresh
        </button>
      </div>

      {/* ── CURRENT PLAN ── */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                isPro ? "bg-neutral-900" : "bg-gray-100 border border-gray-200"
              }`}
            >
              {isPro ? (
                <Zap className="size-4 text-amber-400 fill-amber-400" />
              ) : (
                <span className="text-base">🌱</span>
              )}
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">
                {isPro ? "Pro Plan" : "Free Plan"}
              </p>
              <p className="text-xs text-gray-400">
                {isPro
                  ? sub.billing === "yearly"
                    ? "Billed yearly"
                    : "Billed monthly"
                  : "5 replies per day"}
              </p>
            </div>
          </div>

          {/* Status badge */}
          {isPro && (
            <span
              className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${
                isActive && !isScheduledCancel
                  ? "bg-emerald-50 border-emerald-100 text-emerald-700"
                  : isCanceled
                    ? "bg-red-50 border-red-100 text-red-600"
                    : isPastDue
                      ? "bg-amber-50 border-amber-100 text-amber-700"
                      : isPaused
                        ? "bg-blue-50 border-blue-100 text-blue-600"
                        : isScheduledCancel
                          ? "bg-orange-50 border-orange-100 text-orange-600"
                          : "bg-gray-100 border-gray-200 text-gray-500"
              }`}
            >
              {isScheduledCancel
                ? "Canceling"
                : isActive
                  ? "Active"
                  : isCanceled
                    ? "Canceled"
                    : isPastDue
                      ? "Past due"
                      : isPaused
                        ? "Paused"
                        : "Inactive"}
            </span>
          )}
          {!isPro && (
            <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600">
              Active
            </span>
          )}
        </div>

        <div className="h-px bg-gray-100 mb-5" />

        {/* Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {isPro && renewDate && !isCanceled && (
            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-gray-50 border border-gray-100">
              <CalendarDays className="size-4 text-gray-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-[11px] font-medium text-gray-400 uppercase tracking-widest">
                  {isScheduledCancel ? "Access until" : "Renews"}
                </p>
                <p className="text-sm font-semibold text-gray-800 mt-0.5">
                  {renewDate}
                </p>
              </div>
            </div>
          )}

          {isPro && sub.billing && (
            <div className="flex items-start gap-3 p-3.5 rounded-xl bg-gray-50 border border-gray-100">
              <CreditCard className="size-4 text-gray-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-[11px] font-medium text-gray-400 uppercase tracking-widest">
                  Billing
                </p>
                <p className="text-sm font-semibold text-gray-800 mt-0.5 capitalize">
                  {sub.billing}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Warnings */}
        {isPastDue && (
          <div className="mt-4 flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-50 border border-amber-100">
            <AlertCircle className="size-4 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-semibold text-amber-700 mb-0.5">
                Payment failed
              </p>
              <p className="text-xs text-amber-600 leading-relaxed">
                Your last payment didn't go through. Please update your billing
                info. You still have Pro access during this grace period.
              </p>
            </div>
          </div>
        )}

        {isScheduledCancel && cancelDate && (
          <div className="mt-4 flex items-start gap-2.5 p-3.5 rounded-xl bg-orange-50 border border-orange-100">
            <Clock className="size-4 text-orange-500 shrink-0 mt-0.5" />
            <p className="text-xs text-orange-700 leading-relaxed">
              Your subscription cancels on <strong>{cancelDate}</strong>. You'll
              keep Pro access until then.
            </p>
          </div>
        )}

        {isCanceled && renewDate && (
          <div className="mt-4 flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-100">
            <AlertCircle className="size-4 text-red-400 shrink-0 mt-0.5" />
            <p className="text-xs text-red-600 leading-relaxed">
              Your subscription was canceled. Pro access expires on {renewDate}.
            </p>
          </div>
        )}

        {/* Manage billing — portal */}
        {isPro && sub.has_sub && (
          <div className="mt-5">
            <button
              onClick={handlePortal}
              disabled={portalLoading}
              className="flex items-center justify-between w-full px-4 py-3 rounded-xl border-1 border-gray-200 text-sm font-medium text-gray-700 hover:border-gray-300 hover:text-gray-900 transition group disabled:opacity-50"
            >
              {portalLoading ? "Opening portal…" : "Manage billing"}
              {portalLoading ? (
                <Loader2 className="size-4 animate-spin text-gray-400" />
              ) : (
                <span className="text-gray-400 group-hover:translate-x-0.5 transition-transform">
                  →
                </span>
              )}
            </button>
          </div>
        )}
      </div>

      {/* ── UPGRADE CARD — free users only ── */}
      {!isPro && (
        <div className="rounded-2xl border border-neutral-900 bg-neutral-900 p-6 shadow-xl relative overflow-hidden">
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-white/[0.03] rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-emerald-500/[0.04] rounded-full blur-3xl pointer-events-none" />

          <div className="relative">
            <div className="flex items-center justify-between mb-5">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles className="size-4 text-amber-400" />
                  <p className="text-sm font-semibold text-white">
                    Upgrade to Pro
                  </p>
                </div>
                <p className="text-xs text-gray-500">
                  Unlock unlimited replies and more.
                </p>
              </div>

              {/* Billing toggle */}
              <div className="flex bg-white/10 rounded-full p-0.5">
                <button
                  onClick={() => setSelectedBilling("monthly")}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                    selectedBilling === "monthly"
                      ? "bg-white text-gray-900"
                      : "text-gray-400"
                  }`}
                >
                  Mo
                </button>
                <button
                  onClick={() => setSelectedBilling("yearly")}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all flex items-center gap-1 ${
                    selectedBilling === "yearly"
                      ? "bg-white text-gray-900"
                      : "text-gray-400"
                  }`}
                >
                  Yr
                  <span
                    className={`text-[9px] font-bold ${
                      selectedBilling === "yearly"
                        ? "text-emerald-600"
                        : "text-emerald-400"
                    }`}
                  >
                    −30%
                  </span>
                </button>
              </div>
            </div>

            <div className="flex items-end gap-1 mb-5">
              <span className="text-4xl font-bold text-white">
                ${selectedBilling === "yearly" ? "8" : "12"}
              </span>
              <span className="text-sm text-gray-500 mb-1">/ month</span>
              {selectedBilling === "yearly" && (
                <span className="ml-2 text-xs text-gray-500 mb-1">
                  · $99 billed yearly
                </span>
              )}
            </div>

            <ul className="space-y-2.5 mb-6">
              {proFeatures.map((f) => (
                <li key={f} className="flex items-center gap-2.5">
                  <div className="w-4 h-4 rounded-full bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center shrink-0">
                    <Check className="size-2.5 text-emerald-400" />
                  </div>
                  <span className="text-xs text-gray-300">{f}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={handleUpgrade}
              disabled={upgrading}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold bg-white text-neutral-900 hover:bg-gray-100 active:scale-[0.98] transition-all duration-150 disabled:opacity-60"
            >
              {upgrading ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Sparkles className="size-3.5" />
              )}
              {upgrading ? "Opening checkout…" : "Upgrade to Pro"}
            </button>

            <p className="flex items-center justify-center gap-1.5 text-[11px] text-gray-600 mt-3">
              <Shield className="size-3" />
              7-day money-back guarantee · Cancel anytime
            </p>
          </div>
        </div>
      )}

      {/* ── PRO PERKS ── */}
      {isPro && isActive && (
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-4">
            What's included
          </p>
          <ul className="space-y-3">
            {proFeatures.map((f) => (
              <li key={f} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-neutral-900 flex items-center justify-center shrink-0">
                  <Check className="size-3 text-white" />
                </div>
                <span className="text-sm text-gray-600">{f}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
