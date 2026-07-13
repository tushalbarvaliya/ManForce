export type AuditRole = "Ops Head" | "HR Officer" | "Finance" | "System";

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  user: string;
  role: AuditRole;
  action: string;
  entity: string;
  details: string;
}