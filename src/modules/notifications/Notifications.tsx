import {
    Bell,
    Calendar,
    Check,
    CheckCheck,
    Clock,
    FileText,
    Filter,
    Trash2,
    UserCheck,
    Wallet,
} from "lucide-react";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

type NotificationCategory =
	| "Leave"
	| "Payroll"
	| "Attendance"
	| "Approval"
	| "Announcement";

type Notification = {
	id: string;
	category: NotificationCategory;
	title: string;
	description: string;
	time: string;
	read: boolean;
};

const categoryIcon: Record<NotificationCategory, React.ElementType> = {
	Leave: Calendar,
	Payroll: Wallet,
	Attendance: Clock,
	Approval: UserCheck,
	Announcement: FileText,
};

const seedNotifications: Notification[] = [
	{
		id: "n1",
		category: "Approval",
		title: "Leave request awaiting your approval",
		description: "Aisha Khan requested 3 days of casual leave, 18–20 Aug.",
		time: "5m ago",
		read: false,
	},
	{
		id: "n2",
		category: "Payroll",
		title: "July payslip generated",
		description: "Your payslip for July 2026 is ready to download.",
		time: "1h ago",
		read: false,
	},
	{
		id: "n3",
		category: "Attendance",
		title: "Missed clock-out on Jul 12",
		description: "Regularize your attendance before the 15th to avoid a flag.",
		time: "3h ago",
		read: false,
	},
	{
		id: "n4",
		category: "Leave",
		title: "Leave approved",
		description: "Your request for 14 Jul has been approved by Rahul Mehta.",
		time: "Yesterday",
		read: true,
	},
	{
		id: "n5",
		category: "Announcement",
		title: "Office closed for Independence Day",
		description: "The Ahmedabad office will be closed on 15 Aug 2026.",
		time: "Yesterday",
		read: true,
	},
	{
		id: "n6",
		category: "Approval",
		title: "Expense claim awaiting review",
		description: "Priya Sharma submitted a travel claim of ₹4,200.",
		time: "2 days ago",
		read: true,
	},
	{
		id: "n7",
		category: "Attendance",
		title: "Regularization approved",
		description: "Your attendance correction for 8 Jul was approved.",
		time: "3 days ago",
		read: true,
	},
	{
		id: "n8",
		category: "Payroll",
		title: "Investment declaration due",
		description: "Submit your FY26–27 tax declarations by 31 Jul.",
		time: "4 days ago",
		read: true,
	},
];

function NotificationsPage() {
	const [notifications, setNotifications] =
		useState<Notification[]>(seedNotifications);
	const [filter, setFilter] = useState<"all" | "unread" | NotificationCategory>(
		"all",
	);

	const unreadCount = notifications.filter((n) => !n.read).length;

	const filtered = useMemo(() => {
		return notifications.filter((n) => {
			if (filter === "all") return true;
			if (filter === "unread") return !n.read;
			return n.category === filter;
		});
	}, [notifications, filter]);

	const markAsRead = (id: string) => {
		setNotifications((prev) =>
			prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
		);
	};

	const markAllAsRead = () => {
		setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
	};

	const removeNotification = (id: string) => {
		setNotifications((prev) => prev.filter((n) => n.id !== id));
	};

	return (
		<div className="h-screen w-full bg-white text-black dark:bg-black dark:text-white transition-colors duration-200 flex flex-col overflow-hidden">
			<Card className="flex flex-1 min-h-0 flex-col rounded-none border-0 bg-white shadow-none dark:bg-black">
				<CardHeader className="shrink-0 border border-black/15 dark:border-white/15 pb-4 px-6 pt-6">
					<div className="flex items-start justify-between gap-4">
						<div className="flex items-center gap-3">
							<div className="flex h-10 w-10 items-center justify-center rounded-full border border-black dark:border-white">
								<Bell className="h-4 w-4" />
							</div>
							<div>
								<CardTitle className="text-xl font-semibold tracking-tight">
									Notifications
								</CardTitle>
								<p className="text-sm text-black/50 dark:text-white/50">
									{unreadCount > 0
										? `${unreadCount} unread`
										: "You're all caught up"}
								</p>
							</div>
						</div>

						<Button
							variant="outline"
							size="sm"
							onClick={markAllAsRead}
							disabled={unreadCount === 0}
							className="border-black text-black hover:bg-black hover:text-white disabled:opacity-30 dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-black"
						>
							<CheckCheck className="mr-2 h-4 w-4" />
							Mark all read
						</Button>
					</div>
				</CardHeader>

				<CardContent className="flex-1 min-h-0 space-y-4 overflow-y-auto px-6 pt-6 pb-6">
						<div className="flex flex-wrap items-center gap-2">
							<Filter className="h-4 w-4 text-black/40 dark:text-white/40" />
							{(
								[
									"all",
									"unread",
									"Leave",
									"Payroll",
									"Attendance",
									"Approval",
									"Announcement",
								] as const
							).map((option) => (
								<button
									key={option}
									onClick={() => setFilter(option)}
									className={cn(
										"rounded-full border px-3 py-1 text-xs font-medium tracking-wide transition-colors",
										filter === option
											? "border-black bg-black text-white dark:border-white dark:bg-white dark:text-black"
											: "border-black/20 text-black/60 hover:border-black/50 dark:border-white/20 dark:text-white/60 dark:hover:border-white/50",
									)}
								>
									{option === "all"
										? "All"
										: option === "unread"
											? "Unread"
											: option}
								</button>
							))}
						</div>

						<div className="divide-y divide-black/10 dark:divide-white/10 border border-black/15 dark:border-white/15 rounded-lg">
							{filtered.length > 0 ? (
								filtered.map((notification) => {
									const Icon = categoryIcon[notification.category];
									return (
										<div
											key={notification.id}
											className={cn(
												"group flex items-start gap-3 px-4 py-4 transition-colors",
												!notification.read
													? "bg-black/3 dark:bg-white/5"
													: "bg-transparent",
											)}
										>
											<div
												className={cn(
													"mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border",
													!notification.read
														? "border-black bg-black text-white dark:border-white dark:bg-white dark:text-black"
														: "border-black/20 text-black/50 dark:border-white/20 dark:text-white/50",
												)}
											>
												<Icon className="h-3.5 w-3.5" />
											</div>

											<div className="min-w-0 flex-1">
												<div className="flex items-center gap-2">
													<p
														className={cn(
															"text-sm truncate",
															!notification.read
																? "font-semibold text-black dark:text-white"
																: "font-medium text-black/70 dark:text-white/70",
														)}
													>
														{notification.title}
													</p>
													{!notification.read && (
														<span className="h-1.5 w-1.5 shrink-0 rounded-full bg-black dark:bg-white" />
													)}
												</div>
												<p className="mt-0.5 text-sm text-black/50 dark:text-white/50">
													{notification.description}
												</p>
												<div className="mt-1.5 flex items-center gap-2">
													<span className="rounded-full border border-black/15 px-2 py-0.5 text-[10px] uppercase tracking-wide text-black/40 dark:border-white/15 dark:text-white/40">
														{notification.category}
													</span>
													<span className="text-xs text-black/40 dark:text-white/40">
														{notification.time}
													</span>
												</div>
											</div>

											<div className="flex shrink-0 items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
												{!notification.read && (
													<Button
														variant="ghost"
														size="icon"
														className="h-8 w-8 text-black/50 hover:text-black dark:text-white/50 dark:hover:text-white"
														onClick={() => markAsRead(notification.id)}
														aria-label="Mark as read"
													>
														<Check className="h-4 w-4" />
													</Button>
												)}
												<Button
													variant="ghost"
													size="icon"
													className="h-8 w-8 text-black/50 hover:text-black dark:text-white/50 dark:hover:text-white"
													onClick={() => removeNotification(notification.id)}
													aria-label="Delete notification"
												>
													<Trash2 className="h-4 w-4" />
												</Button>
											</div>
										</div>
									);
								})
							) : (
								<div className="flex flex-col items-center justify-center gap-2 py-16 text-center">
									<Bell className="h-6 w-6 text-black/20 dark:text-white/20" />
									<p className="text-sm text-black/40 dark:text-white/40">
										No notifications here.
									</p>
								</div>
							)}
						</div>
					</CardContent>
				</Card>
		</div>
	);
}

export default NotificationsPage;