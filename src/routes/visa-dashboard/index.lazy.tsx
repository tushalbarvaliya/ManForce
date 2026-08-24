import { createLazyFileRoute } from "@tanstack/react-router";

import VisaDashboard from "@/modules/Overseas Recruitment & Visa/Visa-Dashboard/VisaDashboard";

export const Route = createLazyFileRoute("/visa-dashboard/")({
	component: VisaDashboard,
});
