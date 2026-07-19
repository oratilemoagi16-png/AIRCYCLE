"use client";

import { useState } from "react";
import {
  Plane,
  Scan,
  Database,
  Layers,
  Globe,
  Terminal,
  ChevronUp,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/app/lib/utils";
import type { SuiteApp } from "@/app/lib/types";

const icons: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  Plane,
  Scan,
  Database,
  Layers,
  Globe,
  Terminal,
};

interface AppSuiteLauncherProps {
  apps: SuiteApp[];
}

export function AppSuiteLauncher({ apps }: AppSuiteLauncherProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-lg border border-nd-border bg-nd-surface text-nd-text-secondary transition-colors hover:text-nd-text-primary",
          open && "border-nd-interactive text-nd-interactive",
        )}
      >
        <ChevronUp className={cn("h-5 w-5 transition-transform", open && "rotate-180")} strokeWidth={1.5} />
      </button>

      {open && (
        <div className="absolute bottom-12 right-0 w-56 rounded-xl border border-nd-border bg-nd-surface-raised p-2 shadow-xl">
          <p className="px-2 py-1 font-mono text-caption uppercase tracking-wide text-nd-text-secondary">App Suite</p>
          {apps.map((app) => {
            const Icon = icons[app.icon] || Plane;
            return (
              <a
                key={app.id}
                href={app.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg px-2 py-2 text-nd-text-primary hover:bg-nd-surface"
              >
                <div className="flex items-center gap-2">
                  <Icon className="h-4 w-4 text-nd-interactive" strokeWidth={1.5} />
                  <span className="text-body-sm">{app.name}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      app.status === "ready" ? "bg-nd-success" : "bg-nd-warning",
                    )}
                  />
                  <ExternalLink className="h-3 w-3 text-nd-text-secondary" strokeWidth={1.5} />
                </div>
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}
