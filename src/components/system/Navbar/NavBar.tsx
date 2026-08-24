import { Link, useNavigate } from "@tanstack/react-router";
import { Bell, CircleUser } from "lucide-react";

import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { setToken } from "@/modules/auth/login/store/auth-slice";
import { useAppDispatch } from "@/store/store";
import { notifications } from "@/utils/notification.constant";
import { Button } from "../../ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "../../ui/dropdown-menu";
import { ModeToggle } from "../../ui/mode-toggle";
import { MobileSidebar } from "./mobile-sidebar";

export const NavBar = () => {
	const navigate = useNavigate();
	const dispatch = useAppDispatch();

	const onLogoutHandler = () => {
		dispatch(setToken(null));
		navigate({ to: "/login" });
	};

	return (
		<header className="max-h-16 h-full flex items-center gap-4 border-b bg-background px-4 md:px-6">
			{/* Shows on mobile */}
			<MobileSidebar />
			{/* Right side action buttons, Always on screen */}
			<div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
				<div className="ml-auto" />
				<Popover>
					<PopoverTrigger asChild>
						<Button variant="ghost" size="icon" className="relative">
							<Bell className="h-5 w-5" />
							<span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
						</Button>
					</PopoverTrigger>

					<PopoverContent align="end" className="w-96 p-0">
						<div className="flex items-center justify-between border-b p-4">
							<h3 className="font-semibold">Notifications</h3>
							<span className="text-xs text-muted-foreground">
								{notifications.length} New
							</span>
						</div>

						<div>
							{notifications.map((notification, index) => (
								<div key={notification.id}>
									<div className="flex gap-3 p-4 hover:bg-muted/50 transition-colors cursor-pointer">
										<div>{notification.icon}</div>

										<div className="flex-1">
											<div className="flex items-center justify-between">
												<p className="font-medium text-sm">
													{notification.title}
												</p>

												{notification.unread && (
													<span className="h-2 w-2 rounded-full bg-blue-500" />
												)}
											</div>

											<p className="mt-1 text-sm text-muted-foreground">
												{notification.description}
											</p>

											<p className="mt-2 text-xs text-muted-foreground">
												{notification.time}
											</p>
										</div>
									</div>

									{index !== notifications.length - 1 && <Separator />}
								</div>
							))}
						</div>

						<div className="border-t p-3">
							<Link to="/notifications">
								<Button variant="outline" className="w-full">
									View All Notifications
								</Button>
							</Link>
						</div>
					</PopoverContent>
				</Popover>
				<ModeToggle />
				<DropdownMenu>
					<DropdownMenuTrigger asChild>
						<Button variant="secondary" size="icon" className="rounded-full">
							<CircleUser className="h-5 w-5" />
							<span className="sr-only">Toggle user menu</span>
						</Button>
					</DropdownMenuTrigger>
					<DropdownMenuContent align="end">
						<DropdownMenuLabel>My Account</DropdownMenuLabel>
						<DropdownMenuSeparator />
						<DropdownMenuItem>Settings</DropdownMenuItem>
						<DropdownMenuItem>Support</DropdownMenuItem>
						<DropdownMenuSeparator />
						<DropdownMenuItem onClick={() => onLogoutHandler()}>
							Logout
						</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			</div>
		</header>
	);
};
