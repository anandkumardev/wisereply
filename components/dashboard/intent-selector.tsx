"use client";

import { cn } from "@/lib/utils";
import {
  Wand2,
  ThumbsUp,
  X,
  IndianRupee,
  Clock,
  Calendar,
  HelpCircle,
  Handshake,
} from "lucide-react";

const intents = [
  { label: "Auto-detect", icon: Wand2 },
  { label: "Interested", icon: ThumbsUp },
  { label: "Polite Decline", icon: X },
  { label: "Ask Pricing", icon: IndianRupee },
  { label: "Follow Up", icon: Clock },
  { label: "Book a Call", icon: Calendar },
  { label: "Negotiate Terms", icon: Handshake },
  { label: "Need Info", icon: HelpCircle },
];

export function IntentSelector({
  value,
  onChange,
}: {
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-4">
      {intents.map((intent) => {
        const isActive = value === intent.label;
        const Icon = intent.icon;

        return (
          <button
            key={intent.label}
            type="button"
            onClick={() => onChange(intent.label)}
            className={cn(
              "flex items-center justify-center sm:justify-start gap-2 px-3 py-2.5 rounded-xl text-xs border cursor-pointer transition-colors duration-150",
              "border-gray-200 bg-white text-gray-600",
              isActive && "bg-emerald-50 text-emerald-600 border-emerald-300",
            )}
          >
            <Icon
              className={cn(
                "size-3.5 shrink-0",
                isActive ? "text-emerald-600" : "text-gray-500",
              )}
            />
            <span className="font-medium">{intent.label}</span>
          </button>
        );
      })}
    </div>
  );
}
