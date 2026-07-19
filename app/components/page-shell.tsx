"use client";

import { IconRail } from "./icon-rail";

interface PageShellProps {
  active: string;
  title: string;
  children: React.ReactNode;
}

export function PageShell({ active, title, children }: PageShellProps) {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-nd-black">
      <IconRail active={active} />
      <main className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-16 items-center border-b border-nd-border bg-nd-surface px-6">
          <h1 className="font-display text-heading text-nd-text-display">{title}</h1>
        </header>
        <div className="flex-1 overflow-y-auto p-6">{children}</div>
      </main>
    </div>
  );
}
