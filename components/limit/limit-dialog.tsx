"use client";

import { Dialog } from "@/components/ui/dialog";
import { Sparkles, Clock, Bookmark } from "lucide-react";

type LimitType = "generate" | "save";

const content = {
  generate: {
    icon: Clock,
    title: "Daily limit reached",
    description: "You've used all your free replies for today. Upgrade to Pro for unlimited replies.",
  },
  save: {
    icon: Bookmark,
    title: "Save limit reached",
    description: "Free users can save up to 10 replies. Upgrade to Pro to save unlimited replies.",
  },
};

export function LimitDialog({
  open,
  onClose,
  type,
}: {
  open: boolean;
  onClose: () => void;
  type: LimitType | null;
}) {
  if (!type) return null;
  const selected = content[type];
  if (!selected) return null;

  const { icon: Icon, title, description } = selected;

  return (
    <Dialog open={open} onClose={onClose}>
      <div className="text-center space-y-5">

        {/* Icon */}
        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gray-100 border border-gray-200 mx-auto">
          <Icon className="w-5 h-5 text-gray-600" />
        </div>

        {/* Text */}
        <div className="space-y-1.5">
          <h2 className="text-base font-semibold text-gray-900">{title}</h2>
          <p className="text-xs text-gray-400 leading-relaxed max-w-xs mx-auto">{description}</p>
        </div>

        {/* Divider */}
        <div className="h-px bg-gray-100" />

        {/* Actions */}
        <div className="flex flex-col gap-2.5">
          <button
            onClick={() => { window.location.href = "/pricing"; }}
            className="flex items-center justify-center gap-2 w-full py-2.5 text-sm font-semibold bg-neutral-900 text-white rounded-xl hover:bg-gray-700 active:scale-[0.99] transition-all duration-150 shadow-sm cursor-pointer"
          >
            <Sparkles className="size-3.5" />
            Upgrade to Pro
          </button>

          {type === "generate" ? (
            <button
              onClick={onClose}
              className="w-full py-2.5 text-sm font-medium text-gray-500 border border-gray-200 rounded-xl hover:bg-gray-50 hover:text-gray-700 transition-all duration-150 cursor-pointer"
            >
              Come back tomorrow
            </button>
          ) : (
            <button
              onClick={onClose}
              className="w-full py-2.5 text-sm font-medium text-gray-500 border border-gray-200 rounded-xl hover:bg-gray-50 hover:text-gray-700 transition-all duration-150 cursor-pointer"
            >
              Maybe later
            </button>
          )}
        </div>
      </div>
    </Dialog>
  );
}