'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", value: 28000 },
  { month: "Feb", value: 36000 },
  { month: "Mar", value: 32000 },
  { month: "Apr", value: 42000 },
  { month: "May", value: 48000 },
  { month: "Jun", value: 56000 },
  { month: "Jul", value: 52000 },
  { month: "Aug", value: 64000 },
];

export function RevenueBreakdownChart() {
  return (
    <div className="rounded-2xl border border-nd-border bg-nd-surface p-6">
      <div className="mb-6">
        <p className="font-mono text-label uppercase tracking-wide text-nd-text-secondary">
          REVENUE BREAKDOWN
        </p>
        <h2 className="mt-1 font-sans text-heading font-medium text-nd-text-display">
          Revenue by Month
        </h2>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, bottom: 8, left: -8 }}>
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
              cursor={{ fill: "var(--surface-raised)" }}
              contentStyle={{
                backgroundColor: "var(--surface)",
                border: "1px solid var(--border-visible)",
                borderRadius: "8px",
                color: "var(--text-primary)",
                fontFamily: "var(--font-space-mono)",
                fontSize: 12,
              }}
              formatter={(value) => [`$${Number(value || 0).toLocaleString()}`, ""]}
            />
            <Bar
              dataKey="value"
              fill="var(--text-display)"
              radius={[0, 0, 0, 0]}
              background={{ fill: "var(--border)" }}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
