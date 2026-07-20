import { createLazyFileRoute } from '@tanstack/react-router'

export const Route = createLazyFileRoute('/admin-dashbaord/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/admin-dashbaord/"!</div>
}
