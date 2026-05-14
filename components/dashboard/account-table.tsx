"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { Select } from "@/components/ui/select";
import { filterAccounts, formatCompactCurrency, getPlanSegments, regions, statuses } from "@/lib/data/analytics";
import { useDashboardStore } from "@/lib/store/dashboard-store";
import type { AccountStatus, Region } from "@/types";

export function AccountTable() {
  const filters = useDashboardStore((state) => state.filters);
  const setRegion = useDashboardStore((state) => state.setRegion);
  const setStatus = useDashboardStore((state) => state.setStatus);
  const accounts = useMemo(() => filterAccounts(filters), [filters]);
  const segments = useMemo(() => getPlanSegments(accounts), [accounts]);

  return (
    <section className="rounded-lg border bg-card shadow-soft">
      <div className="flex flex-col gap-4 border-b p-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="font-semibold">Account health</h2>
          <p className="text-sm text-muted-foreground">{accounts.length} accounts match the current filters.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Select aria-label="Filter by region" value={filters.region} onChange={(event) => setRegion(event.target.value as Region | "all")}>
            {regions.map((region) => (
              <option key={region} value={region}>
                {region === "all" ? "All regions" : region}
              </option>
            ))}
          </Select>
          <Select aria-label="Filter by status" value={filters.status} onChange={(event) => setStatus(event.target.value as AccountStatus | "all")}>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status === "all" ? "All statuses" : status.replace("_", " ")}
              </option>
            ))}
          </Select>
        </div>
      </div>
      <div className="grid gap-4 border-b p-5 md:grid-cols-3">
        {segments.map((segment) => (
          <div key={segment.name} className="rounded-md bg-muted p-4">
            <p className="text-sm capitalize text-muted-foreground">{segment.name}</p>
            <p className="mt-2 text-xl font-semibold">{formatCompactCurrency(segment.value)}</p>
          </div>
        ))}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[780px] text-sm">
          <thead className="bg-muted/70 text-left">
            <tr>
              <th className="p-4 font-medium">Company</th>
              <th className="p-4 font-medium">Owner</th>
              <th className="p-4 font-medium">Plan</th>
              <th className="p-4 font-medium">Region</th>
              <th className="p-4 font-medium">MRR</th>
              <th className="p-4 font-medium">Health</th>
              <th className="p-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {accounts.map((account, index) => (
              <motion.tr
                key={account.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.03 }}
                className="border-t"
              >
                <td className="p-4 font-medium">{account.company}</td>
                <td className="p-4 text-muted-foreground">{account.owner}</td>
                <td className="p-4 capitalize">{account.plan}</td>
                <td className="p-4 text-muted-foreground">{account.region}</td>
                <td className="p-4">{formatCompactCurrency(account.mrr)}</td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-24 overflow-hidden rounded-full bg-muted">
                      <div className="h-full rounded-full bg-accent" style={{ width: `${account.healthScore}%` }} />
                    </div>
                    <span>{account.healthScore}</span>
                  </div>
                </td>
                <td className="p-4">
                  <span className="rounded-md bg-muted px-2 py-1 text-xs capitalize">{account.status.replace("_", " ")}</span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
