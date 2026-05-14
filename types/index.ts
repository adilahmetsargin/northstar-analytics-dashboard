export type Plan = "starter" | "growth" | "enterprise";
export type Region = "North America" | "Europe" | "Asia Pacific" | "Latin America";
export type AccountStatus = "active" | "trial" | "past_due" | "churned";

export interface Account {
  id: string;
  company: string;
  owner: string;
  plan: Plan;
  region: Region;
  mrr: number;
  seats: number;
  status: AccountStatus;
  healthScore: number;
  renewalDate: string;
}

export interface Metric {
  label: string;
  value: string;
  delta: number;
  intent: "good" | "warning" | "bad";
}

export interface RevenuePoint {
  month: string;
  revenue: number;
  expansion: number;
  churn: number;
}

export interface SegmentPoint {
  name: Plan;
  value: number;
}

export interface DashboardFilters {
  query: string;
  region: Region | "all";
  status: AccountStatus | "all";
}
