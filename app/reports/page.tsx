"use client";

import { PageShell } from "@/app/components/page-shell";
import { FileBarChart, Download, Calendar } from "lucide-react";

export default function ReportsPage() {
  const reports = [
    { id: "r-1", name: "Daily Flight Summary", format: "PDF", date: "Today" },
    { id: "r-2", name: "Fleet Utilisation", format: "CSV", date: "This week" },
    { id: "r-3", name: "Maintenance Forecast", format: "PDF", date: "This month" },
    { id: "r-4", name: "SACAA Compliance Audit", format: "PDF", date: "Q2" },
    { id: "r-5", name: "Pilot Hours Log", format: "CSV", date: "This month" },
  ];

  return (
    <PageShell active="reports" title="Reports">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {[
          { label: "Total Reports", value: 12 },
          { label: "Scheduled", value: 3 },
          { label: "Exported This Month", value: 47 },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-nd-border bg-nd-surface p-5">
            <p className="font-mono text-caption uppercase tracking-wide text-nd-text-secondary">{s.label}</p>
            <p className="font-display text-display-md text-nd-text-display">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-nd-border bg-nd-surface">
        <div className="flex items-center gap-2 border-b border-nd-border p-4">
          <FileBarChart className="h-5 w-5 text-nd-text-secondary" strokeWidth={1.5} />
          <h2 className="text-body font-medium text-nd-text-primary">Available Reports</h2>
        </div>
        <div className="divide-y divide-nd-border">
          {reports.map((r) => (
            <div key={r.id} className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-nd-surface-raised text-nd-interactive">
                  <FileBarChart className="h-4 w-4" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-body-sm font-medium text-nd-text-primary">{r.name}</p>
                  <p className="flex items-center gap-2 font-mono text-caption text-nd-text-secondary">
                    <Calendar className="h-3 w-3" /> {r.date}
                  </p>
                </div>
              </div>
              <button className="flex items-center gap-1.5 rounded-lg border border-nd-border px-3 py-1.5 font-mono text-caption text-nd-text-primary hover:bg-nd-surface-raised">
                <Download className="h-3.5 w-3.5" strokeWidth={2} />
                {r.format}
              </button>
            </div>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
