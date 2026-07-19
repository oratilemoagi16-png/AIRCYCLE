"use client";

import { useState } from "react";
import { IconRail } from "@/app/components/icon-rail";
import { CommandBar } from "@/app/components/command-bar";
import { LiveMap } from "@/app/components/live-map";
import { DroneDetailPanel } from "@/app/components/drone-detail-panel";
import { BottomRibbon } from "@/app/components/bottom-ribbon";

import {
  drones,
  pilots,
  missions,
  alerts,
  kpis,
  statusCounts,
  activityData,
  weather,
  suiteApps,
} from "@/app/lib/data";
import type { Drone } from "@/app/lib/types";

export default function ControlCentrePage() {
  const [selectedDrone, setSelectedDrone] = useState<Drone | null>(null);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-nd-black">
      <IconRail active="control" />

      <main className="flex flex-1 flex-col overflow-hidden">
        <CommandBar kpis={kpis} suiteApps={suiteApps} alertsCount={alerts.length} />

        <div className="flex flex-1 min-h-0 gap-4 p-4">
          <div className="flex flex-1 flex-col gap-4 min-w-0">
            <LiveMap
              drones={drones}
              selectedDrone={selectedDrone}
              onSelectDrone={setSelectedDrone}
              className="flex-1 min-h-0"
            />

          </div>

          <aside className="hidden w-96 xl:block shrink-0">
            <DroneDetailPanel drone={selectedDrone} />
          </aside>
        </div>

        <BottomRibbon
          missions={missions}
          alerts={alerts}
          pilots={pilots}
          statusCounts={statusCounts}
          activity={activityData}
          weather={weather}
        />
      </main>
    </div>
  );
}
