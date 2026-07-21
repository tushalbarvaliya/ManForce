import { createLazyFileRoute } from "@tanstack/react-router";

import VisaDashboard from "@/modules/Overseas Recruitment & Visa/visa-dashboard/VisaDashboard";

export const Route = createLazyFileRoute("/visa-dashboard/")({
	component: VisaDashboard,
});
