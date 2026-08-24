import { createLazyFileRoute } from "@tanstack/react-router";

import VisaDocumentVerification from "@/modules/Overseas Recruitment & Visa/Visa-Document-Verification/VisaDocumentVerification";

export const Route = createLazyFileRoute("/visa-document-verification/")({
	component: VisaDocumentVerification,
});