"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import type { StatusCount } from "@/app/lib/types";

interface FleetStatusChartProps {
  statusCounts: StatusCount[];
}

export function FleetStatusChart({ statusCounts }: FleetStatusChartProps) {
  return (
    <div className="flex h-full min-h-[140px] flex-col rounded-xl border border-nd-border bg-nd-surface p-4">
      <h3 className="mb-2 font-mono text-label uppercase tracking-wide text-nd-text-secondary">Fleet Status</h3>
      <div className="flex flex-1 items-center gap-4">
        <div className="h-[100px] w-[100px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={statusCounts}
                dataKey="count"
                nameKey="status"
                innerRadius={30}
                outerRadius={48}
                paddingAngle={2}
                stroke="none"
              >
                {statusCounts.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color || "#8884d8"} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#111111",
                  border: "1px solid #2a2a2a",
                  borderRadius: "8px",
                  color: "#e8e8e8",
                }}
                itemStyle={{ color: "#e8e8e8" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex flex-col gap-1.5">
          {statusCounts.map((s) => (
            <div key={s.status} className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: s.color || "#8884d8" }}
              />
              <span className="font-mono text-caption text-nd-text-secondary">{s.status}</span>
              <span className="ml-auto font-mono text-caption text-nd-text-primary">{s.count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
