import { createLazyFileRoute } from '@tanstack/react-router'

export const Route = createLazyFileRoute('/visa-processing-tracker/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/visa-processing-tracker/"!</div>
}
