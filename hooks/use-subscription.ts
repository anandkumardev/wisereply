//hooks/use-subscription.ts
"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import axios from "axios";
import type { SubscriptionResponse } from "@/lib/paddle/types";

const FREE_SUB: SubscriptionResponse = {
  plan: "free",
  status: "inactive",
  billing: null,
  renews_at: null,
  cancel_at: null,
  has_sub: false,
  paddle_customer_id: null,
};

export function useSubscription() {
  const [sub, setSub] = useState<SubscriptionResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const pollRef = useRef<NodeJS.Timeout | null>(null);

  const fetch = useCallback(async () => {
    try {
      const { data } =
        await axios.get<SubscriptionResponse>("/api/subscription");
      setSub(data);
      return data;
    } catch {
      setSub(FREE_SUB);
      return FREE_SUB;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetch();
  }, [fetch]);

  // Poll until subscription is active — for post-checkout race condition
  // Stops polling when plan becomes "pro" or after maxAttempts
  const pollUntilActive = useCallback(
    (intervalMs = 2000, maxAttempts = 10) => {
      let attempts = 0;

      pollRef.current = setInterval(async () => {
        attempts++;
        const data = await fetch();

        if (data.plan === "pro" && data.status === "active") {
          clearInterval(pollRef.current!);
        } else if (attempts >= maxAttempts) {
          clearInterval(pollRef.current!);
        }
      }, intervalMs);
    },
    [fetch],
  );

  useEffect(() => {
    return () => {
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, []);

  return { sub: sub ?? FREE_SUB, loading, refresh: fetch, pollUntilActive };
}
