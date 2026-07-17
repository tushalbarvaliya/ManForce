import { createLazyFileRoute } from "@tanstack/react-router";

const RootComponent=()=>{
	return (<h1>Hello /mobilization </h1>)
}

export const Route = createLazyFileRoute("/mobilization/")({
	component: RootComponent,
});