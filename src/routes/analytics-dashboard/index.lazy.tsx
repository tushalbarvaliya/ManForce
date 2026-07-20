import { createLazyFileRoute } from "@tanstack/react-router";

import AnalyticsDashboard from "@/modules/Reporting & Analytics/analytics-dashboard/AnalyticsDashboard";

export const Route = createLazyFileRoute("/analytics-dashboard/")({
	component: AnalyticsDashboard,
});
