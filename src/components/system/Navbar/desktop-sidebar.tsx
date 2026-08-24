import { Link } from "@tanstack/react-router";

import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import type { NavItem } from "@/types/navbar.types";
import { navSections } from "./navigation-data";


export function SidebarNavLink({ label, to, icon: Icon, badge }: NavItem) {
	return (
		<Link
			to={to}
			className="group flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-sidebar-foreground/70 transition-all hover:bg-sidebar-accent hover:text-sidebar-foreground"
			activeOptions={{ exact: false }}
			activeProps={{
				className:
					"!bg-sidebar-primary !text-sidebar-primary-foreground shadow-md shadow-sidebar-primary/30 font-medium",
			}}
		>
			<Icon className="size-4 shrink-0" strokeWidth={1.75} />
			<span className="flex-1 truncate">{label}</span>

			{typeof badge === "number" && badge > 0 && (
				<Badge
					variant="secondary"
					className="h-5 min-w-5 justify-center rounded-full bg-white/20 px-1.5 text-[11px] font-medium tabular-nums text-inherit"
				>
					{badge}
				</Badge>
			)}
		</Link>
	);
}

const Sidebar = () => {
	return (
		<div className="flex h-screen flex-col bg-sidebar py-4 text-sidebar-foreground">
			<div className="px-4 ">
				<img src="mflogo.png"/>
			</div>

			<Separator className=" bg-sidebar-border my-4" />

			<ScrollArea className="h-[calc(100vh-120px)] px-2.5 bg-sidebar ">
				<nav className="flex flex-col gap-4">
					{navSections.map((section) => (
						<div key={section.label ?? "unlabeled"}>
							{section.label && (
								<div className="mb-1 px-2.5 text-[10px] font-semibold uppercase tracking-wide text-sidebar-primary/80">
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
		</div>
	);
};

export default Sidebar;