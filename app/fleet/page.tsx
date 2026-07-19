"use client";

import { PageShell } from "@/app/components/page-shell";
import { drones, statusCounts } from "@/app/lib/data";
import { cn } from "@/app/lib/utils";
import { Plane, Battery, Signal } from "lucide-react";

export default function FleetPage() {
  return (
    <PageShell active="fleet" title="Fleet">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">
        {statusCounts.map((s) => (
          <div key={s.status} className="rounded-xl border border-nd-border bg-nd-surface p-4">
            <p className="font-mono text-caption uppercase tracking-wide text-nd-text-secondary">{s.status}</p>
            <p className="mt-1 font-display text-display-md" style={{ color: s.color }}>
              {s.count}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {drones.map((drone) => (
          <div
            key={drone.id}
            className="rounded-xl border border-nd-border bg-nd-surface p-5 transition-colors hover:border-nd-interactive"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full border",
                    drone.status === "airborne"
                      ? "border-nd-interactive text-nd-interactive bg-nd-interactive-subtle"
                      : drone.status === "maintenance"
                        ? "border-nd-text-disabled text-nd-text-disabled"
                        : "border-nd-warning text-nd-warning bg-nd-warning/10",
                  )}
                >
                  <Plane className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-body-sm font-medium text-nd-text-primary">{drone.model}</p>
                  <p className="font-mono text-caption text-nd-text-secondary">{drone.serial}</p>
                </div>
              </div>
              <span
                className={cn(
                  "rounded px-2 py-1 font-mono text-caption uppercase tracking-wide",
                  drone.status === "airborne"
                    ? "bg-nd-interactive-subtle text-nd-interactive"
                    : drone.status === "maintenance"
                      ? "bg-nd-surface-raised text-nd-text-disabled"
                      : "bg-nd-warning/10 text-nd-warning",
                )}
              >
                {drone.status}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="flex items-center gap-2 rounded-lg bg-nd-surface-raised px-3 py-2">
                <Battery className="h-4 w-4 text-nd-text-secondary" strokeWidth={1.5} />
                <span className="font-mono text-body-sm text-nd-text-primary">{drone.telemetry.batteryPercent}%</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-nd-surface-raised px-3 py-2">
                <Signal className="h-4 w-4 text-nd-text-secondary" strokeWidth={1.5} />
                <span className="font-mono text-body-sm text-nd-text-primary">{drone.telemetry.signalDbm} dBm</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-nd-surface-raised px-3 py-2">
                <span className="font-mono text-caption text-nd-text-secondary">ALT</span>
                <span className="font-mono text-body-sm text-nd-text-primary">{drone.telemetry.altitudeMeters}m</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
