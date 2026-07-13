import { createLazyFileRoute } from '@tanstack/react-router'
import {  AuditTrailPage } from '@/modules/audit/AuditTrail'

export const Route = createLazyFileRoute('/audit-trail/')({
  component: AuditTrailPage,
})