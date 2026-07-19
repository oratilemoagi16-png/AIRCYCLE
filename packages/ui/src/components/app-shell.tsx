"use client";

import { Activity, Bell, ChevronLeft, ChevronRight, FileText, Menu, Settings, Shield, Truck } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "./sheet";
import { Button } from "./button";
import { cn } from "../lib/utils";

const navigation = [
  ["Live Ops", "/live-ops", Activity],
  ["Fleet", "/fleet", Truck],
  ["Alerts", "/alerts", Bell],
  ["Reports", "/reports", FileText],
  ["Settings", "/settings", Settings],
  ["Admin", "/admin", Shield]
] as const;

function NavLinks({ collapsed = false, mobile = false }: { collapsed?: boolean; mobile?: boolean }) {
  const pathname = usePathname();
  return (
    <nav className={cn("flex flex-col gap-2", mobile ? "pt-8" : "mt-8")} aria-label="Primary navigation">
      {navigation.map(([label, href, Icon]) => {
        const active = pathname === href || (href === "/live-ops" && pathname === "/");
        const link = (
          <Link
            key={href}
            href={href}
            title={collapsed ? label : undefined}
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
              active ? "bg-accent text-accent-foreground shadow-sm" : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
              (collapsed || mobile) && "text-base",
              collapsed && "justify-center px-2"
            )}
          >
            <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
            {!collapsed && <span>{label}</span>}
          </Link>
        );
        return mobile ? (
          <SheetClose key={href} asChild>
            {link}
          </SheetClose>
        ) : (
          link
        );
      })}
    </nav>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 hidden flex-col border-r border-border bg-surface px-3 py-5 lg:flex",
          collapsed ? "w-20" : "w-64"
        )}
      >
        <div className={cn("flex items-center", collapsed ? "justify-center" : "justify-between px-2")}>
          {collapsed ? (
            <Link href="/live-ops" className="text-lg font-semibold text-primary" aria-label="OpsDeck" title="OpsDeck">
              O
            </Link>
          ) : (
            <Link href="/live-ops" className="text-lg font-semibold tracking-tight text-foreground" title="OpsDeck">
              Ops<span className="text-primary">Deck</span>
            </Link>
          )}
          {!collapsed && (
            <Button
              variant="ghost"
              className="h-8 w-8 p-0"
              onClick={() => setCollapsed(true)}
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
          )}
        </div>
        {collapsed && (
          <Button
            variant="ghost"
            className="mt-4 h-8 w-full p-0"
            onClick={() => setCollapsed(false)}
            aria-label="Expand sidebar"
            title="Expand sidebar"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        )}
        <NavLinks collapsed={collapsed} />
      </aside>

      <div className={cn("flex min-h-screen flex-col", collapsed ? "lg:pl-20" : "lg:pl-64")}>
        <header className="sticky top-0 z-30 flex h-16 items-center border-b border-border bg-surface/95 px-4 backdrop-blur lg:hidden sm:px-6">
          <Link href="/live-ops" className="text-lg font-semibold tracking-tight text-foreground">
            Ops<span className="text-primary">Deck</span>
          </Link>
          <div className="ml-auto">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" className="h-10 w-10 p-0" aria-label="Open navigation">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <div className="text-lg font-semibold">Ops<span className="text-primary">Deck</span></div>
                <NavLinks mobile />
              </SheetContent>
            </Sheet>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-screen-2xl px-4 py-8 sm:px-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
