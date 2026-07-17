import { createLazyFileRoute } from "@tanstack/react-router";

export const Route = createLazyFileRoute("/document-verification/")({
	component: RouteComponent,
});

function RouteComponent() {
	return <div>Hello "/document-verification/"!</div>;
}
