"use client";

import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { SavedCard } from "./saved-card";
import { Search, SlidersHorizontal, X, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const tones = ["All", "Professional", "Friendly", "Casual", "Neutral"];
const intents = [
  "All",
  "Auto-detect",
  "Not Interested",
  "Ask Pricing",
  "Follow Up",
  "Book a Call",
  "Need Info",
];

export function SavedList() {
  const [data, setData] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [tone, setTone] = useState("All");
  const [intent, setIntent] = useState("All");
  const [showFilters, setShowFilters] = useState(false);

  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  const observerRef = useRef<HTMLDivElement | null>(null);

  const fetchData = async (pageNum = 1) => {
    setLoading(true);
    const res = await axios.get(`/api/save?page=${pageNum}`);
    if (pageNum === 1) {
      setData(res.data);
    } else {
      setData((prev) => [...prev, ...res.data]);
    }
    if (res.data.length < 10) setHasMore(false);
    setLoading(false);
  };

  useEffect(() => {
    fetchData(1);
  }, []);

  const loadMore = async () => {
    if (loading || !hasMore) return;
    const nextPage = page + 1;
    setPage(nextPage);
    fetchData(nextPage);
  };

  useEffect(() => {
    if (!observerRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) loadMore();
      },
      { threshold: 1 }
    );
    observer.observe(observerRef.current);
    return () => observer.disconnect();
  }, [hasMore, loading, page]);

  const filtered = data.filter((item) => {
    return (
      (search === "" ||
        item.generated_text.toLowerCase().includes(search.toLowerCase())) &&
      (tone === "All" || item.tone === tone) &&
      (intent === "All" || item.intent === intent)
    );
  });

  const removeItem = (id: string) => {
    setData((prev) => prev.filter((item) => item.id !== id));
  };

  const hasActiveFilters = search || tone !== "All" || intent !== "All";
  const activeFilterCount = [tone !== "All", intent !== "All"].filter(Boolean).length;

  return (
    <div className="w-full">
      {/* ── STICKY CONTROL BAR ── */}
      <div className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-gray-100 px-4 py-3 -mx-4 mb-5">
        <div className="flex items-center gap-2">

          {/* SEARCH — grows to fill available space */}
          <div className="relative flex-1 min-w-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-gray-400 pointer-events-none" />
            <input
              placeholder="Search saved replies…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-8 py-2 text-sm bg-gray-50 border border-gray-200 rounded-lg placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-neutral-900/10 focus:bg-white transition-all duration-150"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center justify-center size-4 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-200 transition"
              >
                <X className="size-3" />
              </button>
            )}
          </div>

          {/* FILTER TOGGLE BUTTON — fixed width, never shifts */}
          <button
            onClick={() => setShowFilters((v) => !v)}
            className={cn(
              "relative flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border cursor-pointer transition-all duration-150",
              showFilters || activeFilterCount > 0
                ? "bg-neutral-900 text-white border-neutral-900"
                : "bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100"
            )}
          >
            <SlidersHorizontal className="size-3.5" />
            <span className="hidden sm:inline">Filters</span>
            {activeFilterCount > 0 && (
              <span className="flex items-center justify-center size-4 rounded-full bg-white text-neutral-900 text-[10px] font-bold leading-none">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* EXPANDABLE FILTER PANEL */}
        <div
          className={cn(
            "overflow-hidden transition-all duration-200 ease-in-out",
            showFilters ? "max-h-40 opacity-100 mt-3" : "max-h-0 opacity-0"
          )}
        >
          <div className="space-y-2.5">
            {/* TONE */}
            <div>
              <p className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-1.5 pl-0.5">Tone</p>
              <div className="flex flex-wrap gap-1.5">
                {tones.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTone(t)}
                    className={cn(
                      "px-2.5 py-1 rounded-md text-xs font-medium border cursor-pointer transition-all duration-100",
                      tone === t
                        ? "bg-neutral-900 text-white border-neutral-900"
                        : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* INTENT */}
            <div>
              <p className="text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-1.5 pl-0.5">Intent</p>
              <div className="flex flex-wrap gap-1.5">
                {intents.map((i) => (
                  <button
                    key={i}
                    onClick={() => setIntent(i)}
                    className={cn(
                      "px-2.5 py-1 rounded-md text-xs font-medium border cursor-pointer transition-all duration-100",
                      intent === i
                        ? "bg-neutral-900 text-white border-neutral-900"
                        : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
                    )}
                  >
                    {i}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── RESULT META ROW ── */}
      {data.length > 0 && (
        <div className="flex items-center justify-between mb-4 px-0.5">
          <p className="text-xs text-gray-400">
            <span className="font-semibold text-gray-700">{filtered.length}</span>{" "}
            {filtered.length === 1 ? "reply" : "replies"}
            {search && (
              <> for <span className="text-gray-600 italic">"{search}"</span></>
            )}
          </p>

          {hasActiveFilters && (
            <button
              onClick={() => {
                setSearch("");
                setTone("All");
                setIntent("All");
              }}
              className="text-xs text-gray-400 hover:text-gray-800 flex items-center gap-1 transition"
            >
              <X className="size-3" />
              Clear all
            </button>
          )}
        </div>
      )}

      {/* ── CARD GRID ── */}
      {filtered.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {filtered.map((item) => (
            <SavedCard
              key={item.id}
              item={item}
              removeItem={removeItem}
              refresh={() => fetchData(1)}
            />
          ))}
        </div>
      ) : !loading && data.length > 0 ? (
        /* NO FILTER RESULTS */
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="text-3xl mb-3">🔍</div>
          <p className="text-sm font-medium text-gray-700">No matches found</p>
          <p className="text-xs text-gray-400 mt-1">Try adjusting your filters or search term</p>
          <button
            onClick={() => { setSearch(""); setTone("All"); setIntent("All"); }}
            className="mt-4 text-xs px-3 py-1.5 rounded-lg bg-neutral-900 text-white hover:bg-neutral-700 transition"
          >
            Clear filters
          </button>
        </div>
      ) : null}

      {/* ── INFINITE SCROLL TRIGGER ── */}
      <div ref={observerRef} className="h-10 flex items-center justify-center mt-4">
        {loading && (
          <div className="flex items-center gap-2 text-sm text-gray-400">
             <Loader2 className="size-4 animate-spin" />
            Loading…
          </div>
        )}
      </div>

      {/* ── EMPTY STATE (no data at all) ── */}
      {!loading && data.length === 0 && (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <div className="text-6xl mb-4">📭</div>
          <p className="text-sm font-semibold text-gray-700">No saved replies yet</p>
          <p className="text-xs text-gray-400 mt-1.5 max-w-60 leading-relaxed">
            Save replies you like and reuse them anytime.
          </p>
        </div>
      )}
    </div>
  );
}