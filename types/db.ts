export type Plan = "free" | "pro";

export interface User {
  id: string;
  email: string;
  full_name: string;
  plan: Plan;
  daily_usage_count: number;
  last_usage_date: string;
}
