import { User, Radio } from "lucide-react";
import type { Pilot } from "@/app/lib/types";
import { cn } from "@/app/lib/utils";

interface PilotsStatusProps {
  pilots: Pilot[];
}

export function PilotsStatus({ pilots }: PilotsStatusProps) {
  const online = pilots.filter((p) => p.status !== "offline");

  return (
    <div className="flex h-full min-h-[140px] flex-col rounded-xl border border-nd-border bg-nd-surface p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-mono text-label uppercase tracking-wide text-nd-text-secondary">Pilots Online</h3>
        <span className="rounded bg-nd-success/10 px-1.5 py-0.5 font-mono text-caption text-nd-success">
          {online.length}/{pilots.length}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 overflow-y-auto">
        {pilots.map((pilot) => (
          <div key={pilot.id} className="flex items-center justify-between rounded-lg bg-nd-surface-raised px-3 py-2">
            <div className="flex items-center gap-2">
              <div
                className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full",
                  pilot.status === "flying"
                    ? "bg-nd-interactive-subtle text-nd-interactive"
                    : pilot.status === "online"
                      ? "bg-nd-success/10 text-nd-success"
                      : "bg-nd-surface text-nd-text-disabled",
                )}
              >
                {pilot.status === "flying" ? (
                  <Radio className="h-3.5 w-3.5" strokeWidth={2} />
                ) : (
                  <User className="h-3.5 w-3.5" strokeWidth={2} />
                )}
              </div>
              <div>
                <p className="text-body-sm font-medium text-nd-text-primary">{pilot.name}</p>
                <p className="font-mono text-caption text-nd-text-secondary">{pilot.flightHours}h</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <span
                className={cn(
                  "h-2 w-2 rounded-full",
                  pilot.status === "flying"
                    ? "bg-nd-interactive animate-pulse"
                    : pilot.status === "online"
                      ? "bg-nd-success"
                      : "bg-nd-text-disabled",
                )}
              />
              <span className="font-mono text-caption uppercase tracking-wide text-nd-text-secondary">
                {pilot.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
