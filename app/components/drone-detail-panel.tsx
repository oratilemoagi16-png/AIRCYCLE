"use client";

import { Plane, MapPin, AlertTriangle, Activity } from "lucide-react";
import type { Drone } from "@/app/lib/types";
import { VideoPanel } from "./video-panel";
import { TelemetryGrid } from "./telemetry-grid";
import { cn } from "@/app/lib/utils";

interface DroneDetailPanelProps {
  drone?: Drone | null;
}

const statusText: Record<string, string> = {
  airborne: "Airborne",
  standby: "Standby",
  charging: "Charging",
  maintenance: "Maintenance",
  offline: "Offline",
  alert: "Alert",
};

export function DroneDetailPanel({ drone }: DroneDetailPanelProps) {
  if (!drone) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 rounded-2xl border border-nd-border bg-nd-surface p-6 text-nd-text-secondary">
        <Plane className="h-10 w-10" strokeWidth={1.5} />
        <p className="text-center text-body-sm">Select a drone from the map to view telemetry, video and mission status.</p>
      </div>
    );
  }

  const isAlert = drone.telemetry.batteryPercent < 40 || drone.status === "alert";

  return (
    <div className="flex h-full flex-col gap-4 overflow-y-auto rounded-2xl border border-nd-border bg-nd-surface p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-mono text-caption uppercase tracking-wide text-nd-text-secondary">{drone.serial}</p>
          <h2 className="font-display text-heading text-nd-text-display">{drone.model}</h2>
        </div>
        <div
          className={cn(
            "flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-caption uppercase tracking-wide",
            drone.status === "airborne"
              ? "border-nd-interactive text-nd-interactive bg-nd-interactive-subtle"
              : isAlert
                ? "border-nd-accent text-nd-accent bg-nd-accent-subtle"
                : "border-nd-warning text-nd-warning bg-nd-warning/10",
          )}
        >
          {isAlert && <AlertTriangle className="h-3 w-3" />}
          {statusText[drone.status] || drone.status}
        </div>
      </div>

      <VideoPanel streamPath={drone.streamPath} label={drone.model} />

      <div className="grid grid-cols-2 gap-3 rounded-xl border border-nd-border bg-nd-surface-raised p-3">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-nd-interactive" strokeWidth={1.5} />
          <div>
            <p className="font-mono text-caption text-nd-text-secondary">Lat / Lon</p>
            <p className="font-mono text-body-sm text-nd-text-primary">
              {drone.location.lat.toFixed(4)}, {drone.location.lon.toFixed(4)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-nd-success" strokeWidth={1.5} />
          <div>
            <p className="font-mono text-caption text-nd-text-secondary">Telemetry</p>
            <p className="font-mono text-body-sm text-nd-text-primary">Live · 1s</p>
          </div>
        </div>
      </div>

      <TelemetryGrid telemetry={drone.telemetry} />

      <div className="mt-auto rounded-xl border border-nd-border bg-nd-surface-raised p-3">
        <p className="font-mono text-caption uppercase tracking-wide text-nd-text-secondary">Mission</p>
        <p className="mt-1 text-body-sm text-nd-text-primary">
          {drone.missionId ? `Assigned to ${drone.missionId}` : "No active mission"}
        </p>
      </div>
    </div>
  );
}
