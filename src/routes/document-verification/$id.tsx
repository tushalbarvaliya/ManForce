import { createFileRoute } from "@tanstack/react-router";

import DialogDocumentDetailView from "@/modules/mobilization/DocumentProfileView";

export const Route = createFileRoute("/document-verification/$id")({
	component: DialogDocumentDetailView,
});

