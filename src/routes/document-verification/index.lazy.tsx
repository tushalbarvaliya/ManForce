import { createLazyFileRoute } from "@tanstack/react-router";

import DocumentVerification from "@/modules/mobilization/DocumentVerification";

export const Route = createLazyFileRoute("/document-verification/")({
	component: DocumentVerification,
});
