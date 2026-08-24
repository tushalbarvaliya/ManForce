import { ClipboardList, Settings, Users } from "lucide-react";

import { SectionTitle } from "@/components/system/SectionTitle";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const QuickLinks = () => {
	return (
		<div>
			<SectionTitle>Administration Quick Links</SectionTitle>
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
				{quickActions.map((item) => (
					<Card
						key={item.href}
						className="flex items-center justify-center gap-2"
					>
						{<item.icon className="h-5 w-5" />}
						<h1 className="font-bold font-sm">{item.title}</h1>
						<p className="text-xs text-muted-foreground/60 mb-2">
							{item.description}
						</p>
						<Button className="text-xs text-white">{item.actionLabel}</Button>
					</Card>
				))}
			</div>
		</div>
	);
};

export default QuickLinks;

const quickActions = [
	{
		title: "User Management",
		icon: Users,
		description: "Create, edit, deactivate users & roles",
		actionLabel: "Go to Users",
		href: "/users",
	},
	{
		title: "System Config",
		icon: Settings,
		description: "Company, branch, module settings",
		actionLabel: "Go to Config",
		href: "/config",
	},
	{
		title: "Audit Logs",
		icon: ClipboardList,
		description: "All system events & changes",
		actionLabel: "View Logs",
		href: "/audit-logs",
	},
];
