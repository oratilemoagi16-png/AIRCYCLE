import { Play, Pause, Clock, CheckCircle2 } from "lucide-react";
import type { Mission } from "@/app/lib/types";

interface ActiveMissionsProps {
  missions: Mission[];
}

const statusIcon: Record<string, React.ReactNode> = {
  in_progress: <Play className="h-3.5 w-3.5 text-nd-interactive" strokeWidth={2} />,
  paused: <Pause className="h-3.5 w-3.5 text-nd-warning" strokeWidth={2} />,
  planned: <Clock className="h-3.5 w-3.5 text-nd-text-secondary" strokeWidth={2} />,
  completed: <CheckCircle2 className="h-3.5 w-3.5 text-nd-success" strokeWidth={2} />,
};

export function ActiveMissions({ missions }: ActiveMissionsProps) {
  const active = missions
    .filter((m) => m.status === "in_progress" || m.status === "planned")
    .sort((a) => (a.status === "in_progress" ? -1 : 1));

  return (
    <div className="flex h-full min-h-[140px] flex-col rounded-xl border border-nd-border bg-nd-surface p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-mono text-label uppercase tracking-wide text-nd-text-secondary">Active Missions</h3>
        <span className="rounded bg-nd-interactive-subtle px-1.5 py-0.5 font-mono text-caption text-nd-interactive">
          {active.length}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 overflow-y-auto">
        {active.length === 0 && (
          <p className="text-body-sm text-nd-text-secondary">No active missions.</p>
        )}
        {active.map((mission) => (
          <div
            key={mission.id}
            className="flex items-center justify-between rounded-lg border border-nd-border bg-nd-surface-raised p-2.5"
          >
            <div className="min-w-0">
              <p className="truncate text-body-sm font-medium text-nd-text-primary">{mission.name}</p>
              <p className="truncate font-mono text-caption text-nd-text-secondary">{mission.client || "Internal"}</p>
            </div>
            <div className="flex items-center gap-2">
              {statusIcon[mission.status]}
              <span className="font-mono text-caption uppercase tracking-wide text-nd-text-secondary">
                {mission.status.replace("_", " ")}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
