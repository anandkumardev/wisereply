"use client";

import { Sparkles } from "lucide-react";

type Props = {
  used: number;
  limit: number;
  plan: "free" | "pro";
};

export function UsageMeter({ used, limit, plan }: Props) {
  const percent = (used / limit) * 100;
  const remaining = Math.max(limit - used, 0);

  return (
    <div className="w-full rounded-2xl border border-gray-200 bg-white p-4 space-y-3">

      {/* Header */}
      <div className="flex justify-between text-xs font-semibold text-gray-500">
        <span>Replies Usage</span>
        <span>{plan === "pro" ? "Pro" : "Free"}</span>
      </div>

      {/* Count */}
      <div className="flex justify-between items-end">
        <div className="text-xl font-semibold text-gray-900">
          {used}
          <span className="text-sm text-gray-400"> / {limit}</span>
        </div>
        <span className="text-xs text-gray-500">{remaining} left</span>
      </div>

      {/* Progress */}
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-black transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>

      {/* Upgrade CTA */}
      {plan === "free" && (
        <button className="w-full text-xs py-2 rounded-lg bg-neutral-900 text-white flex items-center justify-center gap-2">
          <Sparkles className="size-3.5" />
          Upgrade
        </button>
      )}
    </div>
  );
}