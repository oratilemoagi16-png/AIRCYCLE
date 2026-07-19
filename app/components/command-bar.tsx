"use client";

import { Bell, Search, User, Plane, Calendar, Users, Activity } from "lucide-react";
import { KpiStat } from "./kpi-stat";
import { AppSuiteLauncher } from "./app-suite-launcher";
import type { FleetKpi, SuiteApp } from "@/app/lib/types";

interface CommandBarProps {
  kpis: FleetKpi[];
  suiteApps: SuiteApp[];
  alertsCount?: number;
}

export function CommandBar({ kpis, suiteApps, alertsCount = 0 }: CommandBarProps) {
  return (
    <header className="flex items-center justify-between gap-4 border-b border-nd-border bg-nd-black px-6 py-4">
      <div className="flex flex-1 items-center gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-nd-text-secondary" />
          <input
            type="text"
            placeholder="Search drones, missions, pilots..."
            className="h-10 w-72 rounded-lg border border-nd-border bg-nd-surface pl-9 pr-4 text-body-sm text-nd-text-primary placeholder:text-nd-text-secondary focus:border-nd-interactive focus:outline-none"
          />
        </div>
      </div>

      <div className="hidden flex-1 items-center justify-center gap-3 xl:flex">
        <KpiStat {...kpis[0]} icon={Plane} className="flex-1 py-2" />
        <KpiStat {...kpis[1]} icon={Calendar} className="flex-1 py-2" />
        <KpiStat {...kpis[2]} icon={Users} className="flex-1 py-2" />
        <KpiStat {...kpis[3]} icon={Activity} className="flex-1 py-2" />
      </div>

      <div className="flex flex-1 items-center justify-end gap-3">
        <AppSuiteLauncher apps={suiteApps} />
        <button className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-nd-border bg-nd-surface text-nd-text-secondary hover:text-nd-text-primary">
          <Bell className="h-5 w-5" strokeWidth={1.5} />
          {alertsCount > 0 && (
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-nd-accent" />
          )}
        </button>
        <div className="flex items-center gap-3 rounded-lg border border-nd-border bg-nd-surface px-3 py-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-nd-interactive-subtle text-nd-interactive">
            <User className="h-4 w-4" strokeWidth={1.5} />
          </div>
          <div className="hidden text-left md:block">
            <p className="text-body-sm font-medium text-nd-text-primary">Ops Control</p>
            <p className="font-mono text-caption text-nd-text-secondary">admin</p>
          </div>
        </div>
      </div>
    </header>
  );
}
