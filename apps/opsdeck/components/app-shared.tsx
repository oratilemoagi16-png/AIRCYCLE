import type { ReactNode } from "react";
import { Activity, Bell, FileText, Settings, Shield, Truck } from "lucide-react";

export type SidebarNavItem = {
	title: string;
	path: string;
	icon: ReactNode;
	isActive?: boolean;
	subItems?: SidebarNavItem[];
};

export type SidebarNavGroup = {
	label?: string;
	items: SidebarNavItem[];
};

export const navGroups: SidebarNavGroup[] = [
	{
		items: [
			{ title: "Live Ops", path: "/live-ops", icon: <Activity /> },
			{ title: "Fleet", path: "/fleet", icon: <Truck /> },
			{ title: "Alerts", path: "/alerts", icon: <Bell /> },
			{ title: "Reports", path: "/reports", icon: <FileText /> },
			{ title: "Settings", path: "/settings", icon: <Settings /> },
			{ title: "Admin", path: "/admin", icon: <Shield /> },
		],
	},
];

export const navLinks: SidebarNavItem[] = navGroups.flatMap((group) => group.items);
