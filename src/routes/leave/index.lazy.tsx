import { createLazyFileRoute } from "@tanstack/react-router";

import LeaveDashboard from "@/modules/leave/LeaveDashboard";

export const Route = createLazyFileRoute("/leave/")({
	component: LeaveDashboard,
});

