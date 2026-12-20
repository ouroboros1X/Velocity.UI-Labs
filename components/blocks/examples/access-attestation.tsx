"use client"

import { useState } from "react"
import { AccessAttestation, type AccessDecision } from "@/components/velocity/library/blocks/tables/access-attestation"

const grants = [
  { id: "g1", principal: "Mira Chen", resource: "Build artifacts", role: "Viewer", reason: "The release team uses this grant for weekly checks." },
  { id: "g2", principal: "Support contractor", resource: "Archive exports", role: "Editor", reason: "The original migration assignment ended in November." },
]

export default function AccessAttestationDemo(_props: { variant?: string }) {
  const [submitted, setSubmitted] = useState<AccessDecision[]>([])
  return (
    <div className="w-full space-y-2">
      <p className="text-xs text-muted-foreground">Sample grants. Submitting saves decisions only in this preview.</p>
      <AccessAttestation grants={grants} onSubmit={async decisions => { setSubmitted(decisions) }} />
      {submitted.length > 0 && <p className="text-sm text-muted-foreground">{submitted.filter(item => item.disposition === "remove").length} marked for removal</p>}
    </div>
  )
}
