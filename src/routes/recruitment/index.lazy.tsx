import { createLazyFileRoute } from "@tanstack/react-router";

import RecruitmentPage from "@/modules/recruitment/Recruitment";

export const Route = createLazyFileRoute("/recruitment/")({
	component: RecruitmentPage,
});
