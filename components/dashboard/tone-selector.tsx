"use client";

import { cn } from "@/lib/utils";
import { Briefcase, Smile, Coffee, Minus } from "lucide-react";

const tones = [
  { label: "Professional", icon: Briefcase },
  { label: "Friendly", icon: Smile },
  { label: "Casual", icon: Coffee },
  { label: "Direct", icon: Minus },
];

export function ToneSelector({
  value,
  onChange,
}: {
  value: string;
  onChange: (val: string) => void;
}) {
  return (
    <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-4">
      {tones.map((tone) => {
        const isActive = value === tone.label;
        const Icon = tone.icon;

        return (
          <button
            key={tone.label}
            onClick={() => onChange(tone.label)}
            className={cn(
              "flex items-center justify-center sm:justify-start gap-2 px-3 py-2.5 rounded-xl text-xs border cursor-pointer transition-colors duration-150",
              "border-gray-200 bg-white text-gray-600",
              isActive && "bg-blue-50 text-blue-600 border-blue-300",
            )}
          >
            <Icon
              className={cn(
                "size-3.5 shrink-0",
                isActive ? "text-blue-600" : "text-gray-500",
              )}
            />
            <span className="font-medium">{tone.label}</span>
          </button>
        );
      })}
    </div>
  );
}
