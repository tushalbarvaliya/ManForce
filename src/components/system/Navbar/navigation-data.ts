import {
	BarChart3,
	Bell,
	Building2,
	Bus,
	CalendarOff,
	ClipboardCheck,
	Clock,
	CreditCard,
	FileText,
	Folder,
	LayoutDashboard,
	MessageSquareWarning,
	Package,
	Plane,
	Receipt,
	Settings,
	ShieldPlus,
	TicketsPlane,
	Truck,
	UserPlus,
	UserSearch,
	Users,
} from "lucide-react";

import type { NavSection, SidebarUser } from "@/types/navbar.types";

export const sidebarUser: SidebarUser = {
	name: "Ahmed Al-Kuwari",
	role: "Operations Head",
	initials: "AK",
};

export const navSections: NavSection[] = [
	{
		label: "Overview",
		items: [{ label: "Dashboard", to: "/dashboard", icon: LayoutDashboard }],
	},
	{
		label: "Talent",
		items: [
			{ label: "Recruitment", to: "/recruitment", icon: UserPlus, badge: 8 },
			{ label: "Workers", to: "/workers", icon: UserSearch },
			{ label: "Mobilization", to: "/mobilization", icon: Truck },
			{ label: "Onboarding", to: "/onboarding", icon: ClipboardCheck },
		],
	},
	{
		label: "Mobilization",
		items: [
			{
				label: "Document Verification",
				to: "/document-verification",
				icon: FileText,
			},
		],
	},
	{
		label: "Overseas Recruitment & Visa",
		items: [
			{
				label: "Visa Dashboard",
				to: "/visa-dashboard",
				icon: TicketsPlane,
			},
			{
				label: "Visa Processing Tracker",
				to: "/visa-processing-tracker",
				icon: Plane,
			},
			{
				label: "Visa Document Verification",
				to: "/visa-document-verification",
				icon: Plane,
			},
		],
	},
	{
		label: "Accommodation / Camp",
		items: [
			{
				label: "Camp Dashboard",
				to: "/camp-dashboard",
				icon: FileText,
			},
		],
	},
	{
		label: "Workforce",
		items: [
			{ label: "Active workforce", to: "/workforce", icon: Users },
			{ label: "Attendance", to: "/attendance", icon: Clock },
			{ label: "Leave management", to: "/leave", icon: CalendarOff },
			{
				label: "Grievances",
				to: "/grievances",
				icon: MessageSquareWarning,
				badge: 3,
			},
		],
	},
	{
		label: "Operations",
		items: [
			{ label: "Camp management", to: "/camp", icon: Building2 },
			{ label: "Transportation", to: "/transportation", icon: Bus },
			{ label: "Assets", to: "/assets", icon: Package },
		],
	},
	{
		label: "Finance",
		items: [
			{ label: "Payroll readiness", to: "/payroll", icon: CreditCard },
			{ label: "Billing and invoice", to: "/billing", icon: Receipt },
		],
	},
	{
		label: "Reporting & Analytics",
		items: [
			{ label: "Analytics Dashboard", to: "/analytics-dashboard", icon: LayoutDashboard },
		],
	},
	{
		label: "Support & Administration",
		items: [
			{ label: "Admin Dashboard", to: "/admin-dashboard", icon: LayoutDashboard },
			{ label: "Reports", to: "/reports", icon: BarChart3 },
			{ label: "Notification", to: "/notifications", icon: Bell },
			{ label: "Documents", to: "/documents", icon: Folder },
			{ label: "Audit trail", to: "/audit-trail", icon: ShieldPlus },
			{ label: "Settings", to: "/settings", icon: Settings },
		],
	},
];
