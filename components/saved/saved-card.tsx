"use client";

import axios from "axios";
import { Trash2, Copy, Check } from "lucide-react";
import { useRef, useEffect, useState } from "react";

const TONE_STYLES: Record<string, string> = {
  Professional: "bg-[#E6F1FB] text-[#185FA5] border-[#B5D4F4]",
  Friendly:     "bg-[#EAF3DE] text-[#3B6D11] border-[#C0DD97]",
  Casual:       "bg-[#FAEEDA] text-[#854F0B] border-[#FAC775]",
  Formal:       "bg-[#EEEDFE] text-[#534AB7] border-[#CECBF6]",
  Direct:       "bg-[#FCEBEB] text-[#A32D2D] border-[#F7C1C1]",
};

const INTENT_STYLES: Record<string, string> = {
  "Auto-detect":    "bg-gray-100 text-gray-600 border-gray-200",
  "Book a Call":    "bg-[#EEEDFE] text-[#534AB7] border-[#CECBF6]",
  "Not Interested": "bg-[#FCEBEB] text-[#A32D2D] border-[#F7C1C1]",
  "Ask Pricing":    "bg-[#FAEEDA] text-[#854F0B] border-[#FAC775]",
  "Follow Up":      "bg-[#E6F1FB] text-[#185FA5] border-[#B5D4F4]",
  "Need Info":      "bg-gray-100 text-gray-600 border-gray-200",
};

const fallback = "bg-gray-100 text-gray-600 border-gray-200";

export function SavedCard({ item, removeItem, refresh }: any) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const textRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    const el = textRef.current;
    if (el) setIsOverflowing(el.scrollHeight > el.clientHeight);
  }, [item.generated_text]);

  const handleDelete = async (e: React.MouseEvent) => {
  e.stopPropagation();

  try {
    await axios.delete(`/api/save?id=${item.id}`);

    // instant UI update
    removeItem(item.id);

  } catch (err) {
    console.error(err);
  }
};

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(item.generated_text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (err) {
      console.error(err);
    }
  };

  const toneClass   = TONE_STYLES[item.tone]   ?? fallback;
  const intentClass = INTENT_STYLES[item.intent] ?? fallback;

  return (
    <div
      onClick={() => setExpanded((p) => !p)}
      className="border border-gray-200 rounded-2xl p-4 bg-white transition-colors duration-150 hover:border-gray-300 cursor-pointer"
    >
      {/* HEADER */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex flex-wrap gap-1.5">
          <span className={`px-2.5 py-1 rounded-full text-[11px] font-medium border ${toneClass}`}>
            {item.tone}
          </span>
          <span className={`px-2.5 py-1 rounded-full text-[11px] font-medium border ${intentClass}`}>
            {item.intent}
          </span>
        </div>

        <div className="flex items-center gap-1.5 flex-shrink-0">
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-[11px] font-medium text-gray-600 hover:text-gray-900 transition"
          >
            {copied ? (
              <><Check className="size-3 text-green-600" /><span className="text-green-700">Copied</span></>
            ) : (
              <><Copy className="size-3" />Copy</>
            )}
          </button>

          <button
            onClick={handleDelete}
            className="w-[26px] h-[26px] flex items-center justify-center rounded-lg border border-gray-200 bg-white hover:bg-red-50 hover:border-red-200 transition group"
          >
            <Trash2 className="size-3.5 text-gray-500 group-hover:text-red-500 transition-colors" />
          </button>
        </div>
      </div>

      {/* DIVIDER */}
      <div className="h-px bg-gray-100 mb-3" />

      {/* BODY */}
      <p
        ref={textRef}
        className={`text-[13px] text-gray-800 leading-relaxed transition-all duration-200 ${
          expanded ? "" : "line-clamp-3 [mask-image:linear-gradient(to_bottom,black_50%,transparent_100%)]"
        }`}
      >
        {item.generated_text}
      </p>

      {/* FOOTER */}
      <div className="mt-3 flex items-center justify-between">
        <span className="text-[11px] text-gray-400">
          {new Date(item.created_at).toLocaleDateString("en-US", {
            month: "short", day: "numeric", year: "numeric",
          })}
        </span>

        {(isOverflowing || expanded) && (
          <button
            onClick={(e) => { e.stopPropagation(); setExpanded((p) => !p); }}
            className="text-[11px] font-medium text-gray-500 hover:text-gray-900 transition"
          >
            {expanded ? "Show less" : "Read more"}
          </button>
        )}
      </div>
    </div>
  );
}