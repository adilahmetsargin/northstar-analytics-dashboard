"use client";

import { Area, AreaChart, Bar, CartesianGrid, ComposedChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { revenueSeries } from "@/lib/data/analytics";

export function RevenueChart() {
  return (
    <section className="rounded-lg border bg-card p-5 shadow-soft">
      <div className="mb-5">
        <h2 className="font-semibold">Revenue performance</h2>
        <p className="text-sm text-muted-foreground">MRR, expansion and churn across the current half.</p>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={revenueSeries}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} />
            <Area type="monotone" dataKey="revenue" fill="hsl(var(--accent) / 0.18)" stroke="hsl(var(--accent))" strokeWidth={2} />
            <Bar dataKey="expansion" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export function ChurnChart() {
  return (
    <section className="rounded-lg border bg-card p-5 shadow-soft">
      <div className="mb-5">
        <h2 className="font-semibold">Churn watch</h2>
        <p className="text-sm text-muted-foreground">Monthly contraction signals.</p>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={revenueSeries}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} />
            <Area type="monotone" dataKey="churn" fill="hsl(var(--destructive) / 0.18)" stroke="hsl(var(--destructive))" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
