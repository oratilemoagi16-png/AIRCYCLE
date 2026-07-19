import { cn } from "@/app/lib/utils";
import type { Telemetry } from "@/app/lib/types";
import { Battery, Gauge, Compass, Navigation, Signal, Satellite, Thermometer, Wind } from "lucide-react";

interface TelemetryGridProps {
  telemetry: Telemetry;
}

function Tile({
  label,
  value,
  unit,
  icon: Icon,
  warning,
}: {
  label: string;
  value: string | number;
  unit?: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  warning?: boolean;
}) {
  return (
    <div className="flex flex-col rounded-lg border border-nd-border bg-nd-surface p-3">
      <div className="flex items-center justify-between">
        <span className="font-mono text-caption uppercase tracking-wide text-nd-text-secondary">{label}</span>
        <Icon className="h-4 w-4 text-nd-text-secondary" strokeWidth={1.5} />
      </div>
      <div className="mt-2 flex items-baseline gap-1">
        <span className={cn("font-display text-heading text-nd-text-display", warning && "text-nd-accent")}>
          {value}
        </span>
        {unit && <span className="font-mono text-caption text-nd-text-secondary">{unit}</span>}
      </div>
    </div>
  );
}

export function TelemetryGrid({ telemetry }: TelemetryGridProps) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Tile label="Altitude" value={telemetry.altitudeMeters} unit="m" icon={Gauge} />
      <Tile label="Speed" value={telemetry.speedMs.toFixed(1)} unit="m/s" icon={Navigation} />
      <Tile label="Heading" value={telemetry.heading} unit="°" icon={Compass} />
      <Tile
        label="Battery"
        value={telemetry.batteryPercent}
        unit="%"
        icon={Battery}
        warning={telemetry.batteryPercent < 40}
      />
      <Tile label="Signal" value={telemetry.signalDbm} unit="dBm" icon={Signal} />
      <Tile label="GPS Sats" value={telemetry.gpsSats} icon={Satellite} />
      {telemetry.temperature !== undefined && (
        <Tile label="Temp" value={telemetry.temperature} unit="°C" icon={Thermometer} />
      )}
      {telemetry.windSpeedMs !== undefined && (
        <Tile label="Wind" value={telemetry.windSpeedMs.toFixed(1)} unit="m/s" icon={Wind} />
      )}
    </div>
  );
}
