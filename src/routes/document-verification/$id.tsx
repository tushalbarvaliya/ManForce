import { createFileRoute } from "@tanstack/react-router";

import DialogDocumentDetailView from "@/modules/mobilization/HRCode";

export const Route = createFileRoute("/document-verification/$id")({
	component: DialogDocumentDetailView,
});

