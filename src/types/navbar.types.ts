import type { LucideIcon } from "lucide-react";

export interface NavItem {
	label: string;
	to: string;
	icon: LucideIcon;
	badge?: number;
}

export interface NavSection {
	label?: string;
	items: NavItem[];
}

export interface SidebarUser {
	name: string;
	role: string;
	initials: string;
	avatarUrl?: string;
}
