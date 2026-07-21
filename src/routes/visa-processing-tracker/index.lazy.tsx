import { createLazyFileRoute } from "@tanstack/react-router";

import VisaProcessingTracker from "@/modules/Overseas Recruitment & Visa/Visa-Processing-Tracker/VIsaProcessingTracker";

export const Route = createLazyFileRoute("/visa-processing-tracker/")({
	component: VisaProcessingTracker,
});