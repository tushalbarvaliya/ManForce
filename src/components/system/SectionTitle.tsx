import type { LucideIcon } from "lucide-react";

export const SectionTitle = ({
	children,
	icon: Icon,
}: {
	children: React.ReactNode;
	icon?: LucideIcon;
}) => (
	<div className="my-4 flex items-center gap-2">
		<span className="h-6 w-1 rounded-full bg-primary" />
		{Icon && <Icon className="h-4 w-4 text-primary" />}
		<h3 className="text-base font-semibold text-foreground">{children}</h3>
	</div>
);
