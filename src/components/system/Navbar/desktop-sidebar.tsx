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
			className="group flex items-center gap-2.5 rounded-md px-2.5 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
			activeOptions={{ exact: false }}
			activeProps={{
				className:
					"!bg-foreground/[0.06] !border-foreground -ml-0.5 pl-[9px] font-medium !text-foreground",
			}}
		>
			<Icon className="size-4 shrink-0" strokeWidth={1.75} />
			<span className="flex-1 truncate">{label}</span>

			{typeof badge === "number" && badge > 0 && (
				<Badge
					variant="secondary"
					className="h-5 min-w-5 justify-center rounded-full px-1.5 text-[11px] font-medium tabular-nums"
				>
					{badge}
				</Badge>
			)}
		</Link>
	);
}

const Sidebar = () => {
	return (
		<div className="flex h-screen flex-col py-4">
			<div className="px-4">
				<h1 className="text-md font-bold">ManforceWill</h1>

				<p className="mt-1 text-xs text-muted-foreground">
					ERP HRMS Platform v2.0
				</p>
			</div>

			<Separator className="my-4" />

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
		</div>
	);
};

export default Sidebar;