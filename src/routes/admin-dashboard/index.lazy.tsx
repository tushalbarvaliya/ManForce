import { createLazyFileRoute } from "@tanstack/react-router";

import Dashboard from "@/modules/Support & Administration/admin-dashboard/Dashboard";

export const Route = createLazyFileRoute("/admin-dashboard/")({
	component: Dashboard,
});
