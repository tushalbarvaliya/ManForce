import { createLazyFileRoute } from "@tanstack/react-router";

import { MFAPage } from "@/modules/auth/mfa/MFAPage";

export const Route = createLazyFileRoute("/mfa/")({
	component: MFAPage,
});
