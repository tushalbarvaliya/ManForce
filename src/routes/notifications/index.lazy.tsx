import { createLazyFileRoute } from "@tanstack/react-router";

import NotificationsPage from "@/modules/notifications/Notifications";

export const Route = createLazyFileRoute("/notifications/")({
	component: NotificationsPage,
});
