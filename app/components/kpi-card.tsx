import { ArrowUp, ArrowDown } from "lucide-react";
import { SegmentedBar } from "./segmented-bar";

export interface KpiCardProps {
  label: string;
  value: string;
  unit: string;
  trend: string;
  trendUp: boolean;
  segments: number;
  filled: number;
}

export function KpiCard({
  label,
  value,
  unit,
  trend,
  trendUp,
  segments,
  filled,
}: KpiCardProps) {
  return (
    <div className="flex flex-col justify-between rounded-2xl border border-nd-border bg-nd-surface p-6">
      <div>
        <p className="font-mono text-label uppercase tracking-wide text-nd-text-secondary">
          {label}
        </p>
        <div className="mt-4 flex items-baseline gap-2">
          <span className="font-display text-display-lg text-nd-text-display">
            {value}
          </span>
          <span className="font-mono text-label text-nd-text-secondary">
            {unit}
          </span>
        </div>
        <div className="mt-2 flex items-center gap-1.5 font-mono text-caption">
          {trendUp ? (
            <ArrowUp className="h-3 w-3 text-nd-success" strokeWidth={1.5} />
          ) : (
            <ArrowDown className="h-3 w-3 text-nd-accent" strokeWidth={1.5} />
          )}
          <span
            className={
              trendUp ? "text-nd-success" : "text-nd-accent"
            }
          >
            {trend}
          </span>
          <span className="text-nd-text-secondary">vs last year</span>
        </div>
      </div>
      <div className="mt-6">
        <SegmentedBar segments={segments} filled={filled} />
      </div>
    </div>
  );
}
