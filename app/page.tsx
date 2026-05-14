import { AccountTable } from "@/components/dashboard/account-table";
import { ChurnChart, RevenueChart } from "@/components/dashboard/revenue-chart";
import { DashboardShell } from "@/components/dashboard/shell";
import { MetricCard } from "@/components/dashboard/metric-card";
import { accounts, getMetrics } from "@/lib/data/analytics";

export default function HomePage() {
  const metrics = getMetrics(accounts);

  return (
    <DashboardShell>
      <main className="space-y-6 p-4 lg:p-8">
        <section className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Executive overview</p>
            <h1 className="text-3xl font-semibold tracking-normal">SaaS revenue dashboard</h1>
          </div>
          <p className="max-w-xl text-sm text-muted-foreground">
            Monitor revenue, account health, expansion and churn from one responsive command center.
          </p>
        </section>
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <MetricCard key={metric.label} metric={metric} />
          ))}
        </section>
        <section className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
          <RevenueChart />
          <ChurnChart />
        </section>
        <AccountTable />
      </main>
    </DashboardShell>
  );
}
