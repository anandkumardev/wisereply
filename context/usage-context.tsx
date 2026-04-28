"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import axios from "axios";

type Plan = "free" | "pro";

type UsageContextType = {
  used: number;
  plan: Plan;
  isPro: boolean;
  limit: number;
  increment: () => void;
  refresh: () => Promise<void>;
};

const FREE_LIMIT = 5;

const UsageContext = createContext<UsageContextType | null>(null);

export function UsageProvider({ children }: { children: React.ReactNode }) {
  const [used, setUsed] = useState(0);
  const [plan, setPlan] = useState<Plan>("free");
  const refreshTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isProRef = useRef(false);

  const fetchUsage = async () => {
    try {
      const res = await axios.get("/api/usage");
      // normalize DB value "FREE"/"PRO" → "free"/"pro"
      const normalized = (res.data.plan as string).toLowerCase() as Plan;
      setUsed(res.data.used);
      setPlan(normalized);

      // mark pro
      if (normalized === "pro") {
        isProRef.current = true;
      }
    } catch (err) {
      console.error("Usage fetch failed:", err);
    }
  };

  useEffect(() => {
    fetchUsage();
  }, []);

  // instant optimistic increment + sync from DB after 2s
  const increment = () => {
    setUsed((prev) => prev + 1);

    // don't refresh if pro
    if (isProRef.current) return;

    // debounce: cancel any pending refresh, schedule a new one
    if (refreshTimer.current) clearTimeout(refreshTimer.current);
    refreshTimer.current = setTimeout(() => {
      fetchUsage();
    }, 2000);
  };

  return (
    <UsageContext.Provider
      value={{
        used,
        plan,
        isPro: plan === "pro",
        limit: plan === "pro" ? Infinity : FREE_LIMIT,
        increment,
        refresh: fetchUsage,
      }}
    >
      {children}
    </UsageContext.Provider>
  );
}

export function useUsage() {
  const ctx = useContext(UsageContext);
  if (!ctx) throw new Error("useUsage must be used inside UsageProvider");
  return ctx;
}
