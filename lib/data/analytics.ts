import type { Account, AccountStatus, DashboardFilters, Metric, Plan, Region, RevenuePoint, SegmentPoint } from "@/types";

export const accounts: Account[] = [
  { id: "acc_nova", company: "Nova Labs", owner: "Maya Chen", plan: "enterprise", region: "North America", mrr: 18400, seats: 220, status: "active", healthScore: 94, renewalDate: "2026-08-15" },
  { id: "acc_orbit", company: "Orbit Finance", owner: "Ethan Cole", plan: "growth", region: "Europe", mrr: 9200, seats: 84, status: "trial", healthScore: 78, renewalDate: "2026-06-01" },
  { id: "acc_lattice", company: "Lattice Health", owner: "Noor Patel", plan: "enterprise", region: "Asia Pacific", mrr: 15100, seats: 160, status: "active", healthScore: 88, renewalDate: "2026-07-22" },
  { id: "acc_pulse", company: "Pulse Retail", owner: "Sofia Garcia", plan: "starter", region: "Latin America", mrr: 1800, seats: 16, status: "past_due", healthScore: 52, renewalDate: "2026-05-28" },
  { id: "acc_vector", company: "Vector Cloud", owner: "James Wilson", plan: "growth", region: "North America", mrr: 7600, seats: 73, status: "active", healthScore: 83, renewalDate: "2026-09-05" },
  { id: "acc_meridian", company: "Meridian Studio", owner: "Ava Martin", plan: "starter", region: "Europe", mrr: 2400, seats: 21, status: "churned", healthScore: 30, renewalDate: "2026-04-18" }
];

export const revenueSeries: RevenuePoint[] = [
  { month: "Jan", revenue: 42000, expansion: 4800, churn: 1800 },
  { month: "Feb", revenue: 45500, expansion: 5200, churn: 2100 },
  { month: "Mar", revenue: 48900, expansion: 6900, churn: 1600 },
  { month: "Apr", revenue: 52400, expansion: 7400, churn: 2400 },
  { month: "May", revenue: 57800, expansion: 9100, churn: 1900 },
  { month: "Jun", revenue: 62100, expansion: 10300, churn: 2200 }
];

export function getMetrics(source: Account[] = accounts): Metric[] {
  const mrr = source.reduce((sum, account) => sum + account.mrr, 0);
  const active = source.filter((account) => account.status === "active").length;
  const atRisk = source.filter((account) => account.healthScore < 60 || account.status === "past_due").length;
  const seats = source.reduce((sum, account) => sum + account.seats, 0);

  return [
    { label: "Monthly recurring revenue", value: formatCompactCurrency(mrr), delta: 14.8, intent: "good" },
    { label: "Active accounts", value: String(active), delta: 6.2, intent: "good" },
    { label: "At-risk accounts", value: String(atRisk), delta: -2.4, intent: atRisk > 1 ? "warning" : "good" },
    { label: "Licensed seats", value: seats.toLocaleString("en-US"), delta: 11.1, intent: "good" }
  ];
}

export function getPlanSegments(source: Account[] = accounts): SegmentPoint[] {
  const plans: Plan[] = ["starter", "growth", "enterprise"];
  return plans.map((plan) => ({
    name: plan,
    value: source.filter((account) => account.plan === plan).reduce((sum, account) => sum + account.mrr, 0)
  }));
}

export function filterAccounts(filters: DashboardFilters, source: Account[] = accounts) {
  const query = filters.query.trim().toLowerCase();

  return source.filter((account) => {
    const matchesQuery = !query || account.company.toLowerCase().includes(query) || account.owner.toLowerCase().includes(query) || account.plan.includes(query);
    const matchesRegion = filters.region === "all" || account.region === filters.region;
    const matchesStatus = filters.status === "all" || account.status === filters.status;

    return matchesQuery && matchesRegion && matchesStatus;
  });
}

export const regions: Array<Region | "all"> = ["all", "North America", "Europe", "Asia Pacific", "Latin America"];
export const statuses: Array<AccountStatus | "all"> = ["all", "active", "trial", "past_due", "churned"];

export function formatCompactCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 1
  }).format(value);
}
