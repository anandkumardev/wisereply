"use client";

import { cn } from "@/lib/utils";
import { Globe, Lock, Languages } from "lucide-react";
import { useState } from "react";

const languages = [
  { label: "English", icon: Globe, proOnly: false },
  { label: "Multilingual", icon: Languages, proOnly: true },
];

export function LanguageSelector({
  value,
  onChange,
  isPro,
}: {
  value: string;
  onChange: (val: string) => void;
  isPro: boolean;
}) {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-4">
      {languages.map((lang) => {
        const isActive = value === lang.label;
        const isLocked = lang.proOnly && !isPro;
        const Icon = lang.icon;

        return (
          <div
            key={lang.label}
            className="relative"
            onMouseEnter={() => {
              if (isLocked && !isPro) setHovered(lang.label);
            }}
            onMouseLeave={() => setHovered(null)}
          >
            <button
              type="button"
              disabled={isLocked}
              onClick={() => !isLocked && onChange(lang.label)}
              className={cn(
                "flex w-full items-center justify-center sm:justify-start gap-2 px-3 py-2.5 rounded-xl text-xs border cursor-pointer transition-colors duration-150",
                isLocked
                  ? "border-gray-200 bg-gray-50 text-gray-300 cursor-not-allowed"
                  : "cursor-pointer border-gray-200 bg-white text-gray-600",
                isActive &&
                  !isLocked &&
                  "bg-violet-50 text-violet-600 border-violet-300"
              )}
            >
              {isLocked ? (
                <Lock className="size-3.5 shrink-0 text-gray-300" />
              ) : (
                <Icon
                  className={cn(
                    "size-3.5 shrink-0",
                    isActive ? "text-violet-600" : "text-gray-500"
                  )}
                />
              )}
              <span className="font-medium">{lang.label}</span>
            </button>

            {/* Tooltip ONLY for free users */}
            {isLocked && !isPro && hovered === lang.label && (
              <div className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap bg-black text-white text-[10px] px-2 py-1 rounded-md shadow-md z-50">
                Upgrade to Pro
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}