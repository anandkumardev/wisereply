"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    Paddle?: any;
  }
}

let initialized = false;

export function PaddleProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (initialized || typeof window === "undefined") return;

    if (!process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN) {
      console.error("Missing Paddle client token");
      return;
    }

    const script = document.createElement("script");
    script.src = "https://cdn.paddle.com/paddle/v2/paddle.js";
    script.async = true;

    script.onload = () => {
      if (!window.Paddle) return;

      const env = process.env.NEXT_PUBLIC_PADDLE_ENVIRONMENT;

      if (env === "sandbox") {
        window.Paddle.Environment.set("sandbox");
      }

      window.Paddle.Initialize({
        token: process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN!,

        eventCallback: (event: any) => {
          console.log("Paddle event:", event.name);

          // SUCCESS (primary)
          if (event.name === "checkout.completed") {
            window.dispatchEvent(new Event("paddle-success"));

            setTimeout(() => {
              window.location.href = "/subscription?payment=success";
            }, 3000);
          }

          // PAYMENT FAILED
          if (event.name === "checkout.payment_failed") {
            window.dispatchEvent(new Event("paddle-failed"));

            setTimeout(() => {
              window.location.href = "/subscription?payment=failed";
            }, 3000);
          }

          // USER CLOSED CHECKOUT
          if (event.name === "checkout.closed") {
            window.dispatchEvent(new Event("paddle-closed"));
          }
        },
      });

      initialized = true;
      console.log("Paddle initialized");
    };

    document.head.appendChild(script);
  }, []);

  return <>{children}</>;
}

// Checkout helper
export function openPaddleCheckout({
  priceId,
  email,
  userId,
  plan,
}: {
  priceId: string;
  email: string;
  userId: string;
  plan: "monthly" | "yearly";
}) {
  if (!window.Paddle) {
    console.log("Payment system not ready. Please refresh.");
    return;
  }

  window.Paddle.Checkout.open({
    settings: {
      displayMode: "overlay",
      theme: "light",
      allowLogout: false,
      showAddTaxId: false,
    },
    items: [{ priceId, quantity: 1 }],
    customer: { email },
    customData: {
      user_id: userId,
      plan,
    },
  });
}
