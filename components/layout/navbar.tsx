"use client";

import { useState } from "react";
import { signOut } from "@/lib/supabase/actions";
import { Logo } from "../shared/logo";
import { LogOut, Sparkles, Menu, X, Infinity } from "lucide-react";
import { useUsage } from "@/context/usage-context";
import Link from "next/link";

function PlanBadge({ plan }: { plan: string }) {
  return plan === "pro" ? (
    <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-50 border border-amber-100 text-amber-700 font-semibold">
      Pro
    </span>
  ) : (
    <span className="text-[10px] px-2 py-0.5 rounded-full bg-gray-100 border border-gray-200 text-gray-500 font-semibold">
      Free
    </span>
  );
}

export function Navbar({ name }: { name?: string }) {
  const { used, limit, plan } = useUsage();
  const pct = Math.min((used / limit) * 100, 100);
  const isPro = plan === "pro";

  const [open, setOpen] = useState(false);

  return (
    <header className="h-14 flex items-center justify-between border-b border-gray-100 bg-white px-4 sm:px-6 relative">

      {/* LEFT */}
      <div className="flex items-center gap-2">

        {/* 📱 Mobile → Logo */}
        <div className="md:hidden">
          <Logo />
        </div>

        {/* 💻 Desktop → Name + Plan */}
        <div className="hidden md:flex items-center gap-2">
          <p className="text-sm text-gray-500">
            <span className="font-semibold text-gray-900 capitalize">
              {name || "User"}
            </span>
          </p>
          <PlanBadge plan={plan} />
        </div>

      </div>

      {/* Desktop Right → ONLY LOGOUT */}
      <div className="hidden md:flex items-center gap-3">
        <form action={signOut}>
          <button className="flex items-center gap-1.5 text-xs font-medium text-gray-500 hover:text-gray-900 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 cursor-pointer transition">
            <LogOut className="size-3.5" />
            Logout
          </button>
        </form>
      </div>

      {/* 📱 MOBILE MENU BUTTON */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden p-2 rounded-lg border border-gray-200"
      >
        {open ? <X size={16} /> : <Menu size={16} />}
      </button>

      {/* 📱 MOBILE DROPDOWN */}
      {open && (
        <div className="absolute top-17 right-4 w-64 bg-white border border-gray-200 rounded-xl shadow-lg p-4 space-y-4 z-50">

          {/* USER */}
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium capitalize text-gray-900">
              {name || "User"}
            </span>
            <PlanBadge plan={plan} />
          </div>

          {/* USAGE / UNLIMITED */}
          {!isPro ? (
            <div>
              <div className="flex justify-between text-xs text-gray-500 mb-1">
                <span>Usage</span>
                <span>{used}/{limit}</span>
              </div>

              <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-neutral-900"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-2 text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-100 px-3 py-2 rounded-lg">
              <Infinity className="size-3.5" />
              Unlimited Access
            </div>
          )}

          {/* UPGRADE (only free users) */}
          {!isPro && (
            <Link
              href="/pricing"
              className="flex items-center justify-center gap-2 text-xs font-semibold bg-neutral-900 text-white px-3 py-2 rounded-lg"
            >
              <Sparkles className="size-3.5" />
              Upgrade Plan
            </Link>
          )}

          {/* LOGOUT */}
          <form action={signOut}>
            <button className="w-full flex items-center justify-center gap-2 text-xs font-medium text-gray-600 border border-gray-200 px-3 py-2 rounded-lg hover:bg-gray-50 transition">
              <LogOut className="size-3.5" />
              Logout
            </button>
          </form>

        </div>
      )}
    </header>
  );
}