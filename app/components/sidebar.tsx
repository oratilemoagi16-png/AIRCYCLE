'use client';

import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ShoppingBag,
  CreditCard,
  BarChart3,
  MessageSquare,
  TrendingUp,
  Megaphone,
  Users,
  Monitor,
  ClipboardList,
  Shield,
  Receipt,
  Puzzle,
  Headphones,
  CircleHelp,
  Settings,
} from "lucide-react";

const mainMenu = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Products", href: "#", icon: ShoppingBag },
  { name: "Transactions", href: "#", icon: CreditCard },
  { name: "Reports & Analytics", href: "#", icon: BarChart3 },
  { name: "Messages", href: "#", icon: MessageSquare },
];

const management = [
  { name: "Team Performance", href: "#", icon: TrendingUp },
  { name: "Campaigns", href: "#", icon: Megaphone },
  { name: "Customer List", href: "#", icon: Users },
  { name: "Channels", href: "#", icon: Monitor },
  { name: "Order Management", href: "#", icon: ClipboardList },
  { name: "Roles & Permissions", href: "#", icon: Shield },
  { name: "Billing & Subscription", href: "#", icon: Receipt },
  { name: "Integrations", href: "#", icon: Puzzle },
];

const settings = [
  { name: "Customer Support", href: "#", icon: Headphones },
  { name: "Help Center", href: "#", icon: CircleHelp },
  { name: "System Settings", href: "#", icon: Settings },
];

function NavGroup({ label, items }: { label: string; items: typeof mainMenu }) {
  const pathname = usePathname();
  return (
    <div className="px-6 py-4">
      <p className="font-mono text-label uppercase tracking-wide text-nd-text-secondary mb-3">
        {label}
      </p>
      <ul className="space-y-1">
        {items.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <li key={item.name}>
              <a
                href={item.href}
                className={`group relative flex items-center gap-3 rounded-lg px-3 py-2 text-body-sm transition-colors ${
                  isActive
                    ? "bg-nd-surface-raised text-nd-text-display"
                    : "text-nd-text-secondary hover:bg-nd-surface-raised hover:text-nd-text-primary"
                }`}
              >
                {isActive && (
                  <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 bg-nd-accent" />
                )}
                <Icon className="h-5 w-5" strokeWidth={1.5} />
                <span className="font-mono">{item.name}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-30 flex h-screen w-72 flex-col border-r border-nd-border bg-nd-surface">
      <div className="flex items-center gap-3 px-6 py-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-nd-border-visible bg-nd-black">
          <span className="font-display text-body font-bold text-nd-text-display">
            A
          </span>
        </div>
        <div>
          <p className="font-mono text-body font-bold uppercase tracking-wide text-nd-text-display">
            AIRCYCLE
          </p>
          <p className="font-mono text-caption text-nd-text-secondary">
            Sales Dashboard
          </p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto">
        <NavGroup label="Main Menu" items={mainMenu} />
        <NavGroup label="Management" items={management} />
        <NavGroup label="Settings" items={settings} />
      </nav>
    </aside>
  );
}
