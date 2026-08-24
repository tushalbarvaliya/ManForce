import { createLazyFileRoute } from "@tanstack/react-router";

import { SignUp } from "@/modules/auth/signup/SignUp";

export const Route = createLazyFileRoute("/signup/")({
	component: SignUp,
});
