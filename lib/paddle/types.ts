// lib/paddle/types.ts

export type SubscriptionPlan = "free" | "pro";

export type SubscriptionStatus =
  | "active"
  | "canceled"
  | "past_due"
  | "paused"
  | "trialing"
  | "inactive";

export type BillingInterval = "monthly" | "yearly";

// What the /api/subscription endpoint returns
export interface SubscriptionResponse {
  plan: SubscriptionPlan;
  status: SubscriptionStatus;
  billing: BillingInterval | null;
  renews_at: string | null; // ISO date
  cancel_at: string | null; // scheduled cancellation
  has_sub: boolean;
  paddle_customer_id: string | null;
}

// Paddle webhook event structure
export interface PaddleWebhookEvent {
  event_id: string; // evt_xxx — used for idempotency
  event_type: string;
  occurred_at: string;
  notification_id: string;
  data: PaddleSubscriptionData;
}

export interface PaddleSubscriptionData {
  id: string; // sub_xxx
  status: string;
  customer_id: string; // ctm_xxx
  items: PaddleSubscriptionItem[];
  current_billing_period?: {
    starts_at: string;
    ends_at: string;
  };
  scheduled_change?: {
    action: "cancel" | "pause" | "resume";
    effective_at: string;
    resume_at?: string;
  };
  custom_data?: {
    user_id?: string;
    plan?: BillingInterval;
  };
  first_billed_at?: string;
  next_billed_at?: string;
  paused_at?: string;
  canceled_at?: string;
}

export interface PaddleSubscriptionItem {
  status: string;
  price: {
    id: string; // pri_xxx
    billing_cycle?: {
      interval: "day" | "week" | "month" | "year";
      frequency: number;
    };
  };
  quantity: number;
}
