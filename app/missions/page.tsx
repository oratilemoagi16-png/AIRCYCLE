"use client";

import { PageShell } from "@/app/components/page-shell";
import { missions } from "@/app/lib/data";
import { cn } from "@/app/lib/utils";
import { Calendar, MapPin, Play, Pause, Clock, CheckCircle2 } from "lucide-react";

export default function MissionsPage() {
  return (
    <PageShell active="missions" title="Missions">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {missions.map((mission) => (
          <div
            key={mission.id}
            className="rounded-xl border border-nd-border bg-nd-surface p-5"
          >
            <div className="flex items-start justify-between">
              <h3 className="text-body-sm font-medium text-nd-text-primary">{mission.name}</h3>
              <MissionStatusBadge status={mission.status} />
            </div>
            <p className="mt-1 font-mono text-caption text-nd-text-secondary">{mission.client || "Internal"}</p>

            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2 text-nd-text-secondary">
                <Calendar className="h-4 w-4" strokeWidth={1.5} />
                <span className="font-mono text-caption">{mission.start.toLocaleString()}</span>
              </div>
              <div className="flex items-center gap-2 text-nd-text-secondary">
                <MapPin className="h-4 w-4" strokeWidth={1.5} />
                <span className="font-mono text-caption">{mission.waypoints.length} waypoints</span>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <button className="rounded-lg bg-nd-interactive-subtle px-3 py-1.5 font-mono text-caption text-nd-interactive hover:opacity-90">
                View Plan
              </button>
              <button className="rounded-lg border border-nd-border px-3 py-1.5 font-mono text-caption text-nd-text-primary hover:bg-nd-surface-raised">
                Logs
              </button>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}

function MissionStatusBadge({ status }: { status: string }) {
  const icon =
    status === "in_progress" ? (
      <Play className="h-3 w-3" />
    ) : status === "planned" ? (
      <Clock className="h-3 w-3" />
    ) : status === "paused" ? (
      <Pause className="h-3 w-3" />
    ) : (
      <CheckCircle2 className="h-3 w-3" />
    );

  const color =
    status === "in_progress"
      ? "text-nd-interactive bg-nd-interactive-subtle border-nd-interactive"
      : status === "planned"
        ? "text-nd-text-secondary bg-nd-surface-raised border-nd-border"
        : status === "paused"
          ? "text-nd-warning bg-nd-warning/10 border-nd-warning"
          : "text-nd-success bg-nd-success/10 border-nd-success";

  return (
    <span className={cn("flex items-center gap-1 rounded border px-2 py-1 font-mono text-caption uppercase tracking-wide", color)}>
      {icon}
      {status.replace("_", " ")}
    </span>
  );
}
