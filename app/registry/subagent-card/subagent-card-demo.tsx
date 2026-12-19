"use client"

import { SubagentCard } from "@/components/spectrumui/subagent-card"

export default function SubagentCardDemo() {
  return (
    <div className="mx-auto w-full max-w-xl p-4">
      <SubagentCard
        role="Registry Auditor"
        model="velocity-sonnet"
        status="completed"
        duration="2.4s"
        task="Inspect public registry dependencies and validate TypeScript exports"
        steps={[
          { id: "s1", tool: "read_file", detail: "registry.json", status: "completed", duration: "180ms" },
          { id: "s2", tool: "run_command", detail: "tsc --noEmit", status: "completed", duration: "1.9s" },
        ]}
        result="All 10 new component modules export clean TypeScript signatures without circular dependencies."
      />
    </div>
  )
}
