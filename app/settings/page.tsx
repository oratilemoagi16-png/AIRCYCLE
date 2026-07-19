"use client";

import { PageShell } from "@/app/components/page-shell";
import { Settings, Shield, Bell, Map, Database } from "lucide-react";

export default function SettingsPage() {
  const sections = [
    { id: "org", icon: Shield, label: "Organisation & Tenants", desc: "Manage organisations, roles and invitations." },
    { id: "notif", icon: Bell, label: "Notifications", desc: "Alert thresholds, channels and escalation rules." },
    { id: "map", icon: Map, label: "Map & Geofences", desc: "Basemap providers, restricted zones and geofence rules." },
    { id: "data", icon: Database, label: "Integrations", desc: "Skydra, Pinpoint, AeroVault, WebODM, MediaMTX endpoints." },
    { id: "sys", icon: Settings, label: "System", desc: "Audit log retention, backups and security policies." },
  ];

  return (
    <PageShell active="settings" title="Settings">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {sections.map((section) => (
          <button
            key={section.id}
            className="rounded-xl border border-nd-border bg-nd-surface p-5 text-left transition-colors hover:border-nd-interactive"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-nd-interactive-subtle text-nd-interactive">
                <section.icon className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-body font-medium text-nd-text-primary">{section.label}</p>
                <p className="mt-1 text-body-sm text-nd-text-secondary">{section.desc}</p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </PageShell>
  );
}
