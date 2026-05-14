import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { Metric } from "@/types";

export function MetricCard({ metric }: { metric: Metric }) {
  const positive = metric.delta >= 0;

  return (
    <article className="rounded-lg border bg-card p-5 shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">{metric.label}</p>
          <p className="mt-3 text-3xl font-semibold">{metric.value}</p>
        </div>
        <span className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium ${positive ? "bg-accent/15 text-accent-foreground" : "bg-destructive/10 text-destructive"}`}>
          {positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
          {Math.abs(metric.delta)}%
        </span>
      </div>
    </article>
  );
}
