"use client";

import { PageShell } from "@/app/components/page-shell";
import { drones } from "@/app/lib/data";
import { cn } from "@/app/lib/utils";
import { Wrench, AlertTriangle, CheckCircle2, Clock } from "lucide-react";

export default function MaintenancePage() {
  const records = [
    { id: "m-1", droneId: "drn-04", type: "100h inspection", due: "3 days", status: "due" },
    { id: "m-2", droneId: "drn-01", type: "Motor check", due: "7 days", status: "scheduled" },
    { id: "m-3", droneId: "drn-02", type: "Battery cycle count", due: "Completed today", status: "done" },
  ];

  return (
    <PageShell active="maintenance" title="Maintenance">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {[
          { label: "Due soon", value: 1, icon: AlertTriangle, color: "text-nd-warning" },
          { label: "Scheduled", value: 1, icon: Clock, color: "text-nd-interactive" },
          { label: "Completed", value: 1, icon: CheckCircle2, color: "text-nd-success" },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border border-nd-border bg-nd-surface p-5">
            <div className="flex items-center gap-3">
              <stat.icon className={cn("h-6 w-6", stat.color)} strokeWidth={1.5} />
              <div>
                <p className="font-mono text-caption uppercase tracking-wide text-nd-text-secondary">{stat.label}</p>
                <p className="font-display text-display-md text-nd-text-display">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-nd-border bg-nd-surface">
        <div className="flex items-center gap-2 border-b border-nd-border p-4">
          <Wrench className="h-5 w-5 text-nd-text-secondary" strokeWidth={1.5} />
          <h2 className="text-body font-medium text-nd-text-primary">Maintenance Records</h2>
        </div>
        <div className="divide-y divide-nd-border">
          {records.map((r) => {
            const drone = drones.find((d) => d.id === r.droneId);
            return (
              <div key={r.id} className="flex items-center justify-between p-4">
                <div>
                  <p className="text-body-sm font-medium text-nd-text-primary">{r.type}</p>
                  <p className="font-mono text-caption text-nd-text-secondary">{drone?.model ?? r.droneId}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-caption text-nd-text-secondary">{r.due}</span>
                  <StatusPill status={r.status} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </PageShell>
  );
}

function StatusPill({ status }: { status: string }) {
  const styles =
    status === "due"
      ? "bg-nd-accent-subtle text-nd-accent border-nd-accent"
      : status === "scheduled"
        ? "bg-nd-interactive-subtle text-nd-interactive border-nd-interactive"
        : "bg-nd-success/10 text-nd-success border-nd-success";

  return (
    <span className={cn("rounded border px-2 py-1 font-mono text-caption uppercase tracking-wide", styles)}>
      {status}
    </span>
  );
}
