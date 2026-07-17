import { Search, Bell } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";

export function Header() {
  return (
    <header className="mb-8 flex items-start justify-between gap-6">
      <div>
        <nav className="mb-1 font-mono text-caption uppercase tracking-wide text-nd-text-secondary">
          Dashboard <span className="text-nd-border-visible">/</span>{" "}
          <span className="text-nd-text-primary">Overview</span>
        </nav>
        <h1 className="font-sans text-display-md font-medium text-nd-text-display">
          Welcome back, Salung
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative hidden md:block">
          <Search
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-nd-text-secondary"
            strokeWidth={1.5}
          />
          <input
            type="text"
            placeholder="Search..."
            className="h-10 w-64 rounded-lg border border-nd-border-visible bg-nd-surface-raised pl-9 pr-4 font-mono text-body-sm text-nd-text-primary placeholder:text-nd-text-disabled focus:border-nd-text-secondary focus:outline-none"
          />
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-nd-border-visible text-nd-text-secondary transition-colors hover:text-nd-text-primary"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" strokeWidth={1.5} />
        </button>

        <ThemeToggle />

        <div className="h-10 w-10 rounded-lg border border-nd-border-visible bg-nd-surface-raised" />
      </div>
    </header>
  );
}
