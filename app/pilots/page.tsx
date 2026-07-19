"use client";

import { PageShell } from "@/app/components/page-shell";
import { pilots } from "@/app/lib/data";
import { cn } from "@/app/lib/utils";
import { User, Award, Radio } from "lucide-react";

export default function PilotsPage() {
  return (
    <PageShell active="pilots" title="Pilots">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {pilots.map((pilot) => (
          <div key={pilot.id} className="rounded-xl border border-nd-border bg-nd-surface p-5">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-full",
                    pilot.status === "flying"
                      ? "bg-nd-interactive-subtle text-nd-interactive"
                      : pilot.status === "online"
                        ? "bg-nd-success/10 text-nd-success"
                        : "bg-nd-surface-raised text-nd-text-disabled",
                  )}
                >
                  <User className="h-6 w-6" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-body font-medium text-nd-text-primary">{pilot.name}</p>
                  <p className="font-mono text-caption uppercase tracking-wide text-nd-text-secondary">{pilot.role}</p>
                </div>
              </div>
              {pilot.status === "flying" && (
                <Radio className="h-5 w-5 text-nd-interactive animate-pulse" strokeWidth={1.5} />
              )}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {pilot.certs.map((cert) => (
                <span
                  key={cert}
                  className="flex items-center gap-1 rounded bg-nd-surface-raised px-2 py-1 font-mono text-caption text-nd-text-primary"
                >
                  <Award className="h-3 w-3 text-nd-warning" strokeWidth={2} />
                  {cert}
                </span>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-nd-surface-raised p-3">
                <p className="font-mono text-caption text-nd-text-secondary">Flight Hours</p>
                <p className="font-display text-heading text-nd-text-display">{pilot.flightHours}</p>
              </div>
              <div className="rounded-lg bg-nd-surface-raised p-3">
                <p className="font-mono text-caption text-nd-text-secondary">Status</p>
                <p className={cn("font-mono text-body-sm", pilot.status === "offline" ? "text-nd-text-disabled" : "text-nd-text-primary")}>
                  {pilot.status}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
