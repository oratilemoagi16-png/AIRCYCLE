import { ActiveMissions } from "./active-missions";
import { AlertsStrip } from "./alerts-strip";
import { PilotsStatus } from "./pilots-status";
import { FleetStatusChart } from "./fleet-status-chart";
import { MissionActivityChart } from "./mission-activity-chart";
import { WeatherBrief } from "./weather-brief";
import type { Mission, Alert, Pilot, StatusCount, ActivityPoint, Weather } from "@/app/lib/types";

interface BottomRibbonProps {
  missions: Mission[];
  alerts: Alert[];
  pilots: Pilot[];
  statusCounts: StatusCount[];
  activity: ActivityPoint[];
  weather: Weather;
}

export function BottomRibbon({
  missions,
  alerts,
  pilots,
  statusCounts,
  activity,
  weather,
}: BottomRibbonProps) {
  return (
    <div className="grid grid-cols-1 gap-4 border-t border-nd-border bg-nd-black p-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
      <ActiveMissions missions={missions} />
      <AlertsStrip alerts={alerts} />
      <PilotsStatus pilots={pilots} />
      <FleetStatusChart statusCounts={statusCounts} />
      <MissionActivityChart data={activity} />
      <WeatherBrief weather={weather} />
    </div>
  );
}
