import { Menu } from "lucide-react";

import {
	setSidebarVisibility,
	toogleSidebarVisibility,
} from "@/components/system/navbar/store/sidebar-slice";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { useAppDispatch, useAppSelector } from "@/store/store";


import { SidebarNavLink } from "./desktop-sidebar";
import { navSections } from "./navigation-data";

const NavToggleBtn = () => {
	const dispatch = useAppDispatch();

	return (
		<Button
			variant="outline"
			size="icon"
			className="shrink-0 flex md:hidden"
			onClick={() => dispatch(toogleSidebarVisibility())}
		>
			<Menu className="h-5 w-5" />
			<span className="sr-only">Toggle navigation menu</span>
		</Button>
	);
};

export const MobileSidebar = () => {
	const { isOpen } = useAppSelector((state) => state.sidebar);

	const dispatch = useAppDispatch();

	const onCloseHandler = () => dispatch(setSidebarVisibility(false));

	return (
		<Sheet open={isOpen} onOpenChange={() => onCloseHandler()}>
			<NavToggleBtn />
			<SheetContent side="left" className="w-67.5">
				<div className="px-4 pt-2">
					<h1 className="text-md font-bold">ManforceWill</h1>
					<p className="mt-1 text-xs text-muted-foreground">
						ERP HRMS Platform v2.0
					</p>
				</div>
				<Separator className="my-0" />
				<ScrollArea className="h-[calc(100vh-120px)] px-2.5">
					<nav className="flex flex-col gap-4">
						{navSections.map((section) => (
							<div key={section.label ?? "unlabeled"}>
								{section.label && (
									<div className="mb-1 px-2.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground/70">
										{section.label}
									</div>
								)}

								<div className="flex flex-col gap-0.5">
									{section.items.map((item) => (
										<SidebarNavLink key={item.to} {...item} />
									))}
								</div>
							</div>
						))}
					</nav>
				</ScrollArea>
			</SheetContent>
		</Sheet>
	);
};
