import { createLazyFileRoute } from "@tanstack/react-router";

import { ForgotPassword } from "@/modules/auth/forgot-password/ForgotPassword";

export const Route = createLazyFileRoute("/forgot-password/")({
	component: ForgotPassword,
});
