'use client';

import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { SegmentedControl } from "./segmented-control";

const data = [
  { month: "Jan", existing: 18000, new: 8000 },
  { month: "Feb", existing: 22000, new: 10000 },
  { month: "Mar", existing: 20000, new: 14000 },
  { month: "Apr", existing: 26000, new: 12000 },
  { month: "May", existing: 30000, new: 16000 },
  { month: "Jun", existing: 36000, new: 18000 },
  { month: "Jul", existing: 34000, new: 22000 },
  { month: "Aug", existing: 40000, new: 24000 },
];

export function SalesTrendChart() {
  const [period, setPeriod] = useState("monthly");

  return (
    <div className="rounded-2xl border border-nd-border bg-nd-surface p-6">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-label uppercase tracking-wide text-nd-text-secondary">
            SALES TREND
          </p>
          <h2 className="mt-1 font-sans text-heading font-medium text-nd-text-display">
            Sales Summary
          </h2>
        </div>
        <SegmentedControl
          options={[
            { label: "Weekly", value: "weekly" },
            { label: "Monthly", value: "monthly" },
            { label: "Yearly", value: "yearly" },
          ]}
          value={period}
          onChange={setPeriod}
        />
      </div>

      <div className="mb-4 flex items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-nd-text-display" />
          <span className="font-mono text-caption text-nd-text-secondary">
            EXISTING USERS
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-0.5 w-4 border-t border-dashed border-nd-text-secondary" />
          <span className="font-mono text-caption text-nd-text-secondary">
            NEW USERS
          </span>
        </div>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 8, bottom: 8, left: -8 }}>
            <CartesianGrid
              vertical={false}
              stroke="var(--border)"
              strokeDasharray="0"
            />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "var(--text-secondary)",
                fontSize: 12,
                fontFamily: "var(--font-space-mono)",
              }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "var(--text-secondary)",
                fontSize: 12,
                fontFamily: "var(--font-space-mono)",
              }}
              tickFormatter={(v) => `$${v / 1000}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "var(--surface)",
                border: "1px solid var(--border-visible)",
                borderRadius: "8px",
                color: "var(--text-primary)",
                fontFamily: "var(--font-space-mono)",
                fontSize: 12,
              }}
              itemStyle={{ color: "var(--text-primary)" }}
              labelStyle={{ color: "var(--text-secondary)", marginBottom: 8 }}
              formatter={(value) => [`$${Number(value || 0).toLocaleString()}`, ""]}
            />
            <Line
              type="monotone"
              dataKey="existing"
              stroke="var(--text-display)"
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: "var(--text-display)" }}
            />
            <Line
              type="monotone"
              dataKey="new"
              stroke="var(--text-secondary)"
              strokeWidth={1.5}
              strokeDasharray="4 4"
              dot={false}
              activeDot={{ r: 4, fill: "var(--text-secondary)" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
