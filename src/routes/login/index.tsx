import { createFileRoute } from "@tanstack/react-router";

import { Login } from "@/modules/auth/login/Login";

export const Route = createFileRoute("/login/")({
	component: Login,
});
