"use client"

import { SessionAuditLog } from "@/components/velocity/widgets/security/session-audit-log"

export default function SessionAuditLogDemo() {
  return (
    <div className="flex items-center justify-center p-4">
      <SessionAuditLog />
    </div>
  )
}
