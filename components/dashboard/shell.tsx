"use client";

import { BarChart3, Bell, Building2, CreditCard, LayoutDashboard, Moon, Search, Settings, Sun, Users } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDashboardStore } from "@/lib/store/dashboard-store";

const navItems = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Accounts", icon: Building2 },
  { label: "Revenue", icon: BarChart3 },
  { label: "Customers", icon: Users },
  { label: "Billing", icon: CreditCard },
  { label: "Settings", icon: Settings }
];

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const { theme, setTheme } = useTheme();
  const query = useDashboardStore((state) => state.filters.query);
  const setQuery = useDashboardStore((state) => state.setQuery);

  return (
    <div className="min-h-screen bg-muted/35">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r bg-background lg:block">
        <div className="flex h-16 items-center border-b px-6">
          <div>
            <p className="font-semibold">Northstar Analytics</p>
            <p className="text-xs text-muted-foreground">SaaS revenue command center</p>
          </div>
        </div>
        <nav className="space-y-1 p-3">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className={`flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm transition ${index === 0 ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </aside>
      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 border-b bg-background/85 backdrop-blur">
          <div className="flex h-16 items-center justify-between gap-4 px-4 lg:px-8">
            <div className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                aria-label="Search accounts"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search accounts, owners, plans..."
                className="pl-9"
              />
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" aria-label="Notifications">
                <Bell className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" aria-label="Toggle theme" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
                <Sun className="h-4 w-4 dark:hidden" />
                <Moon className="hidden h-4 w-4 dark:block" />
              </Button>
            </div>
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}
