// lib/paddle/verify-webhook.ts
// Paddle uses ts=timestamp;h1=hmac-sha256 format

import crypto from "crypto";

export function verifyPaddleWebhook(
  rawBody: string,
  signatureHeader: string,
  secret: string,
): boolean {
  try {
    // Header format: "ts=1234567890;h1=abc123..."
    const parts: Record<string, string> = {};
    for (const part of signatureHeader.split(";")) {
      const [key, ...rest] = part.split("=");
      parts[key] = rest.join("="); // handle base64 = signs
    }

    const { ts, h1 } = parts;
    if (!ts || !h1) {
      console.error("Paddle signature header malformed");
      return false;
    }

    // Reject webhooks older than 5 minutes
    const webhookAge = Date.now() / 1000 - parseInt(ts, 10);
    if (webhookAge > 300) {
      console.error("Paddle webhook too old:", webhookAge, "seconds");
      return false;
    }

    // Compute expected HMAC
    const signedPayload = `${ts}:${rawBody}`;
    const expected = crypto
      .createHmac("sha256", secret)
      .update(signedPayload)
      .digest("hex");

    // Timing-safe comparison
    if (expected.length !== h1.length) return false;
    return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(h1));
  } catch (err) {
    console.error("Webhook verification error:", err);
    return false;
  }
}
