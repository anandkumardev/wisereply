"use client";

import { cn } from "@/lib/utils";
import { Mail, UserPen } from "lucide-react";

export function ModeToggle({
  mode,
  setMode,
}: {
  mode: "email" | "text";
  setMode: (val: "email" | "text") => void;
}) {
  return (
    <div className="mt-4 inline-flex items-center">

      {/* CONTAINER */}
      <div className="relative flex items-center p-1 rounded-xl border border-gray-200 bg-white">

        {/* 🔥 SLIDER */}
        <div
          className={cn(
            "absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-lg",
            "bg-neutral-900 shadow-sm",
            "transition-all duration-200 ease-out will-change-transform",

            mode === "email"
              ? "left-1 translate-x-0"
              : "left-1 translate-x-full"
          )}
        />

        {/* EMAIL */}
        <button
          onClick={() => setMode("email")}
          className={cn(
            "relative z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer",

            mode === "email"
              ? "text-white"
              : "text-gray-500 hover:text-gray-700"
          )}
        >
          <Mail className="size-3.5" />
          From Email
        </button>

        {/* TEXT */}
        <button
          onClick={() => setMode("text")}
          className={cn(
            "relative z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer",

            mode === "text"
              ? "text-white"
              : "text-gray-500 hover:text-gray-700"
          )}
        >
          <UserPen className="size-3.5" />
          From Text
        </button>
      </div>
    </div>
  );
}