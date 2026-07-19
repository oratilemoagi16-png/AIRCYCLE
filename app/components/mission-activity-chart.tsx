"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";
import type { ActivityPoint } from "@/app/lib/types";

interface MissionActivityChartProps {
  data: ActivityPoint[];
}

export function MissionActivityChart({ data }: MissionActivityChartProps) {
  return (
    <div className="flex h-full min-h-[140px] flex-col rounded-xl border border-nd-border bg-nd-surface p-4">
      <h3 className="mb-2 font-mono text-label uppercase tracking-wide text-nd-text-secondary">Mission Activity (24h)</h3>
      <div className="flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" vertical={false} />
            <XAxis dataKey="time" tick={{ fill: "#888888", fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "#888888", fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#111111",
                border: "1px solid #2a2a2a",
                borderRadius: "8px",
                color: "#e8e8e8",
              }}
            />
            <Legend wrapperStyle={{ fontSize: 11, color: "#888888" }} />
            <Line
              type="monotone"
              dataKey="flights"
              name="Flights"
              stroke="#00c2ff"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
            />
            <Line
              type="monotone"
              dataKey="distanceKm"
              name="Distance km"
              stroke="#d4a843"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
