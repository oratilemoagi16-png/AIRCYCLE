"use client";

import { useState } from "react";
import {
  Radar,
  Plane,
  Calendar,
  Users,
  Wrench,
  FileBarChart,
  Settings,
  ChevronRight,
  LucideIcon,
} from "lucide-react";
import { cn } from "@/app/lib/utils";
import Link from "next/link";

type Module = {
  id: string;
  icon: LucideIcon;
  label: string;
  href: string;
};

const modules: Module[] = [
  { id: "control", icon: Radar, label: "Control Centre", href: "/" },
  { id: "fleet", icon: Plane, label: "Fleet", href: "/fleet" },
  { id: "missions", icon: Calendar, label: "Missions", href: "/missions" },
  { id: "pilots", icon: Users, label: "Pilots", href: "/pilots" },
  { id: "maintenance", icon: Wrench, label: "Maintenance", href: "/maintenance" },
  { id: "reports", icon: FileBarChart, label: "Reports", href: "/reports" },
  { id: "settings", icon: Settings, label: "Settings", href: "/settings" },
];

interface IconRailProps {
  active?: string;
}

export function IconRail({ active = "control" }: IconRailProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <nav
      className={cn(
        "flex h-screen flex-col border-r border-nd-border bg-nd-surface transition-all duration-200",
        expanded ? "w-48" : "w-16",
      )}
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
    >
      <div className="flex h-16 items-center justify-center border-b border-nd-border">
        <span className="font-display text-display-md text-nd-text-display">
          {expanded ? "OpsDeck" : "OD"}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-1 overflow-y-auto p-2">
        {modules.map((m) => {
          const Icon = m.icon;
          const isActive = active === m.id;
          return (
            <Link
              key={m.id}
              href={m.href}
              title={m.label}
              className={cn(
                "group flex items-center gap-3 rounded-lg px-3 py-3 transition-colors",
                isActive
                  ? "bg-nd-interactive-subtle text-nd-interactive"
                  : "text-nd-text-secondary hover:bg-nd-surface-raised hover:text-nd-text-primary",
              )}
            >
              <Icon className="h-5 w-5 shrink-0" strokeWidth={1.5} />
              {expanded && (
                <span className="truncate text-body-sm font-medium">{m.label}</span>
              )}
              {expanded && isActive && (
                <ChevronRight className="ml-auto h-4 w-4 shrink-0 opacity-60" />
              )}
            </Link>
          );
        })}
      </div>

      <div className="border-t border-nd-border p-2">
        <div
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-3 text-nd-text-secondary",
            expanded && "text-body-sm",
          )}
        >
          <div className="h-2 w-2 rounded-full bg-nd-success" />
          {expanded && <span>Ops normal</span>}
        </div>
      </div>
    </nav>
  );
}
