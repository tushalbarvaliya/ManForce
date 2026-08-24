import { createLazyFileRoute } from "@tanstack/react-router";

import Dashboard from "@/modules/dashboard/Dashboard";

export const Route = createLazyFileRoute("/dashboard/")({
	component: Dashboard,
});
