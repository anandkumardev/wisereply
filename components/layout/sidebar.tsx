"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Bookmark,
  CreditCard,
  User,
  Sparkles,
  Infinity
} from "lucide-react";
import { Logo } from "../shared/logo";
import { useUsage } from "@/context/usage-context";

const routes = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Saved Replies", href: "/saved", icon: Bookmark },
  { label: "Subscription", href: "/subscription", icon: CreditCard },
  { label: "Account", href: "/account", icon: User },
];

export function Sidebar() {
  const pathname = usePathname();
  const { used, limit, plan } = useUsage();
  const isPro = plan === "pro";
  const pct = isPro ? 0 : Math.min((used / limit) * 100, 100);
  const remaining = limit - used;
  // SVG ring
  const r = 20;
  const circ = 2 * Math.PI * r;
  const dash = circ - (pct / 100) * circ;

  return (
    <aside className="hidden md:flex w-56 flex-col bg-white border-r border-gray-100 shrink-0">
      {/* Logo */}
      <div className="h-14 flex items-center px-5 border-b border-gray-100">
        <Logo />
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-3 mt-4 space-y-4">
        {routes.map((route) => {
          const Icon = route.icon;
          const isActive = pathname === route.href;
          return (
           <Link
  key={route.href}
  href={route.href}
  className={cn(
    "group flex items-center gap-3 px-3 py-2 rounded-lg text-sm ",
    "transition-all duration-150 ease-out",

    // base
    "text-gray-500",

    // hover
    "hover:bg-gray-50 hover:text-gray-900",

    // active
    isActive &&
      "bg-gray-100 text-gray-900"
  )}
>
  {/* ICON */}
  <Icon size={18}/>

  {/* LABEL */}
  <span className="truncate">{route.label}</span>
</Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="px-3 py-4 space-y-2 border-t border-gray-100">
        {!isPro && (
  <div className="flex items-center gap-3 px-3 py-3 rounded-xl bg-gray-50 border border-gray-100">

    {/* Ring */}
    <div className="shrink-0">
      <svg width="44" height="44" viewBox="0 0 44 44">
        <circle
          cx="22"
          cy="22"
          r={r}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="3.5"
        />
        <circle
          cx="22"
          cy="22"
          r={r}
          fill="none"
          stroke={pct >= 90 ? "#ef4444" : "#111827"}
          strokeWidth="3.5"
          strokeDasharray={circ}
          strokeDashoffset={dash}
          strokeLinecap="round"
          transform="rotate(-90 22 22)"
          className="transition-all duration-500"
        />
        <text
          x="22"
          y="26"
          textAnchor="middle"
          fontSize="9"
          fontWeight="600"
          fill="#111827"
        >
          {`${used}/${limit}`}
        </text>
      </svg>
    </div>

    {/* Text */}
    <div className="min-w-0">
      <p className="text-xs font-semibold text-gray-800 leading-tight">
        {remaining > 0 ? `${remaining} Left` : "Limit reached"}
      </p>

      <p className="text-[10px] text-gray-400 mt-0.5">
        Free Plan · 5 replies/day
      </p>
    </div>

  </div>
)}

        {isPro && (
           <div className="flex items-center justify-center gap-2 text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-100 px-3 py-2 rounded-lg">
              <Infinity className="size-3.5" />
              Unlimited Access
            </div>
        )}

        {/* Upgrade — only on free */}
        {!isPro && (
          <Link
            href="/pricing"
            className="flex items-center justify-center gap-1.5 w-full py-2 text-xs font-semibold rounded-lg bg-neutral-900 text-white hover:bg-gray-700 transition-all duration-150 shadow-sm"
          >
            <Sparkles className="size-3" />
            Upgrade to Pro
          </Link>
        )}
      </div>
    </aside>
  );
}
