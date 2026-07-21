import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/visa-document-verification/index/laxy')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/visa-document-verification/index/laxy"!</div>
}
