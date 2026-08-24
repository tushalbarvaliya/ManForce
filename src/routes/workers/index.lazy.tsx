import { createLazyFileRoute } from "@tanstack/react-router";

import Worker from "@/modules/workers/Worker";

export const Route = createLazyFileRoute("/workers/")({
	component: Worker,
});
