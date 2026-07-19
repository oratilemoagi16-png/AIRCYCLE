import { Cloud, Wind, Eye, Droplets, Sun } from "lucide-react";
import type { Weather } from "@/app/lib/types";

interface WeatherBriefProps {
  weather: Weather;
}

export function WeatherBrief({ weather }: WeatherBriefProps) {
  return (
    <div className="flex h-full min-h-[140px] flex-col rounded-xl border border-nd-border bg-nd-surface p-4">
      <h3 className="mb-2 font-mono text-label uppercase tracking-wide text-nd-text-secondary">Weather Brief</h3>
      <div className="flex flex-1 flex-col justify-between">
        <div className="flex items-center gap-3">
          <Sun className="h-8 w-8 text-nd-warning" strokeWidth={1.5} />
          <div>
            <p className="font-display text-heading text-nd-text-display">{weather.tempC}°C</p>
            <p className="font-mono text-caption uppercase tracking-wide text-nd-text-secondary">{weather.condition}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 pt-2">
          <div className="flex items-center gap-2">
            <Wind className="h-4 w-4 text-nd-interactive" strokeWidth={1.5} />
            <span className="font-mono text-caption text-nd-text-primary">{weather.windMs} m/s {weather.windDir}</span>
          </div>
          <div className="flex items-center gap-2">
            <Eye className="h-4 w-4 text-nd-success" strokeWidth={1.5} />
            <span className="font-mono text-caption text-nd-text-primary">{weather.visibilityKm} km</span>
          </div>
          <div className="flex items-center gap-2">
            <Droplets className="h-4 w-4 text-nd-interactive" strokeWidth={1.5} />
            <span className="font-mono text-caption text-nd-text-primary">{weather.humidity}%</span>
          </div>
          <div className="flex items-center gap-2">
            <Cloud className="h-4 w-4 text-nd-text-secondary" strokeWidth={1.5} />
            <span className="font-mono text-caption text-nd-text-primary">Clear</span>
          </div>
        </div>
        {weather.advisory && (
          <p className="mt-2 border-t border-nd-border pt-2 font-mono text-caption text-nd-warning">
            {weather.advisory}
          </p>
        )}
      </div>
    </div>
  );
}
