"use client"

import { RestoreRehearsal, type RestoreRehearsalProps } from "@/components/velocity/library/blocks/tables/restore-rehearsal"

const snapshots = [
  { id: "nightly", label: "Nightly backup", capturedAt: "Dec 18" },
  { id: "archive", label: "Archive backup", capturedAt: "Dec 11" },
]
const targets = [{ id: "sandbox", label: "Rehearsal sandbox" }]

const simulate: RestoreRehearsalProps["run"] = async ({ snapshotId, signal }) => {
  await new Promise<void>((resolve, reject) => {
    const stop = () => { clearTimeout(timer); reject(signal.reason) }
    const timer = setTimeout(() => { signal.removeEventListener("abort", stop); resolve() }, 550)
    signal.addEventListener("abort", stop, { once: true })
  })
  const schemaMatches = snapshotId === "nightly"
  return [
    { id: "integrity", label: "Snapshot integrity", passed: true, detail: "The snapshot checksum matches its manifest." },
    { id: "schema", label: "Schema compatibility", passed: schemaMatches, detail: schemaMatches ? "All expected tables are present." : "The archive uses an older schema version." },
  ]
}

export default function RestoreRehearsalDemo(_props: { variant?: string }) {
  return <div className="w-full space-y-2"><p className="text-xs text-muted-foreground">Simulated verification using sample backups.</p><RestoreRehearsal snapshots={snapshots} targets={targets} run={simulate} /></div>
}
