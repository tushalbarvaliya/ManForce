import { createLazyFileRoute } from "@tanstack/react-router";

import Settings from "@/modules/settings/Settings";

export const Route = createLazyFileRoute("/settings/")({
	component: Settings,
});
