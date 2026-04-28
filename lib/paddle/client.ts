const PADDLE_BASE_URL =
  process.env.PADDLE_ENVIRONMENT === "production"
    ? "https://api.paddle.com"
    : "https://sandbox-api.paddle.com";

export async function paddleRequest(path: string, options: RequestInit = {}) {
  const rawKey = process.env.PADDLE_API_KEY;
  const apiKey = rawKey?.replace(/\s/g, "");

  if (!apiKey) {
    throw new Error("PADDLE_API_KEY not set");
  }

  const res = await fetch(`${PADDLE_BASE_URL}${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      ...(options.headers ?? {}),
    },
  });

  let json: any;
  try {
    json = await res.json();
  } catch {
    throw new Error("Invalid JSON response from Paddle");
  }

  if (!res.ok) {
    console.error("Paddle API error:", {
      path,
      status: res.status,
      error: json,
    });
    throw new Error(json?.error?.detail ?? "Paddle API failed");
  }

  return json.data;
}

// FINAL: with deep linking + validation
export async function createPortalSession(
  customerId: string,
  subscriptionId: string,
) {
  if (!customerId || !subscriptionId) {
    throw new Error("Missing customerId or subscriptionId");
  }

  const data = await paddleRequest(`/customers/${customerId}/portal-sessions`, {
    method: "POST",
    body: JSON.stringify({
      subscription_ids: [subscriptionId],
    }),
  });

  const portalUrl =
    data?.urls?.general?.overview ?? data?.urls?.general ?? data?.url;

  if (!portalUrl) {
    console.error("No portal URL in Paddle response:", data);
    throw new Error("No portal URL returned");
  }

  return { url: portalUrl };
}
