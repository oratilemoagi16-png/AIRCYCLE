import { AlertTriangle, Info, AlertOctagon } from "lucide-react";
import { cn } from "@/app/lib/utils";
import type { Alert } from "@/app/lib/types";

interface AlertsStripProps {
  alerts: Alert[];
}

export function AlertsStrip({ alerts }: AlertsStripProps) {
  return (
    <div className="flex h-full min-h-[140px] flex-col rounded-xl border border-nd-border bg-nd-surface p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-mono text-label uppercase tracking-wide text-nd-text-secondary">Alerts</h3>
        <span className="rounded bg-nd-accent-subtle px-1.5 py-0.5 font-mono text-caption text-nd-accent">
          {alerts.length}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 overflow-y-auto">
        {alerts.length === 0 && (
          <p className="text-body-sm text-nd-text-secondary">No active alerts.</p>
        )}
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={cn(
              "flex items-start gap-3 rounded-lg border p-2.5",
              alert.severity === "critical"
                ? "border-nd-accent bg-nd-accent-subtle text-nd-accent"
                : alert.severity === "warning"
                  ? "border-nd-warning/30 bg-nd-warning/10 text-nd-warning"
                  : "border-nd-interactive/30 bg-nd-interactive-subtle text-nd-interactive",
            )}
          >
            {alert.severity === "critical" ? (
              <AlertOctagon className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} />
            ) : alert.severity === "warning" ? (
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} />
            ) : (
              <Info className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} />
            )}
            <div className="min-w-0">
              <p className={cn("truncate text-body-sm font-medium", "text-nd-text-primary")}>{alert.title}</p>
              <p className="truncate text-caption text-nd-text-secondary">{alert.message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
