import { createLazyFileRoute } from "@tanstack/react-router";

import Dashboard from "@/modules/Accommodation Camp/DashBoard/Dashboard";

export const Route = createLazyFileRoute("/camp-dashboard/")({
	component: Dashboard,
});