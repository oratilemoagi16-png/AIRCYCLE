"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "./sheet";
import { Button } from "./button";
import { cn } from "../lib/utils";

const sections = [
  ["Live Ops", "/live-ops"],
  ["Fleet", "/fleet"],
  ["Alerts", "/alerts"],
  ["Reports", "/reports"],
  ["Settings", "/settings"],
  ["Admin", "/admin"]
] as const;

function NavLinks({ mobile = false }: { mobile?: boolean }) {
  const pathname = usePathname();
  return (
    <nav className={cn(mobile ? "flex flex-col gap-2 pt-8" : "hidden items-center gap-1 lg:flex")} aria-label="Primary navigation">
      {sections.map(([label, href]) => {
        const active = pathname === href || (href === "/live-ops" && pathname === "/");
        const link = (
          <Link
            key={href}
            href={href}
            className={cn(
              "rounded-md px-3 py-2 text-sm font-medium transition-colors",
              active ? "bg-accent text-accent-foreground shadow-sm" : "text-muted-foreground hover:bg-accent/50 hover:text-foreground",
              mobile && "text-base"
            )}
          >
            {label}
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
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-surface/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-screen-2xl items-center gap-6 px-4 sm:px-6">
          <Link href="/live-ops" className="shrink-0 text-lg font-semibold tracking-tight text-foreground">
            Ops<span className="text-primary">Deck</span>
          </Link>
          <NavLinks />
          <div className="ml-auto lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" className="h-10 w-10 p-0" aria-label="Open navigation">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <div className="text-lg font-semibold">Ops<span className="text-primary">Deck</span></div>
                <NavLinks mobile />
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-screen-2xl px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}
