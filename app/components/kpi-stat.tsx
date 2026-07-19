import { ArrowUp, ArrowDown, Minus, LucideIcon } from "lucide-react";
import { cn } from "@/app/lib/utils";
import type { FleetKpi } from "@/app/lib/types";

interface KpiStatProps extends FleetKpi {
  icon?: LucideIcon;
  className?: string;
}

export function KpiStat({
  label,
  value,
  unit,
  change,
  trend,
  icon: Icon,
  className,
}: KpiStatProps) {
  const TrendIcon = trend === "up" ? ArrowUp : trend === "down" ? ArrowDown : Minus;
  const trendColor =
    trend === "up" ? "text-nd-success" : trend === "down" ? "text-nd-accent" : "text-nd-text-secondary";

  return (
    <div className={cn("flex items-center gap-4 rounded-xl border border-nd-border bg-nd-surface-raised px-5 py-3", className)}>
      {Icon && (
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-nd-interactive-subtle text-nd-interactive">
          <Icon className="h-5 w-5" strokeWidth={1.5} />
        </div>
      )}
      <div>
        <p className="font-mono text-label uppercase tracking-wide text-nd-text-secondary">{label}</p>
        <div className="mt-1 flex items-baseline gap-1.5">
          <span className="font-display text-display-md text-nd-text-display">{value}</span>
          {unit && <span className="font-mono text-caption text-nd-text-secondary">{unit}</span>}
        </div>
        {change && (
          <div className={cn("mt-0.5 flex items-center gap-1 font-mono text-caption", trendColor)}>
            <TrendIcon className="h-3 w-3" strokeWidth={2} />
            <span>{change}</span>
            <span className="text-nd-text-secondary">vs last 24h</span>
          </div>
        )}
      </div>
    </div>
  );
}
