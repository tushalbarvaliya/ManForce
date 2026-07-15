import { createLazyFileRoute } from "@tanstack/react-router";

import LeaveDashboard from "@/modules/leaves/LeaveDashboard";

export const Route = createLazyFileRoute("/leave/")({
	component: LeaveDashboard,
});

