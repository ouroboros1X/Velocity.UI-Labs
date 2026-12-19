"use client"

import { TracingBeam } from "@/components/spectrumui/tracing-beam"

const sections = [
  {
    id: "discover",
    badge: "Phase 01",
    title: "Discover Across Reference Ecosystems",
    content: "Compare functional patterns and interaction contracts instead of relying on surface component names.",
  },
  {
    id: "dedupe",
    badge: "Phase 02",
    title: "Consolidate & Deduplicate",
    content: "Merge overlapping visual modes into parameterized components rather than shipping shallow single-purpose clones.",
  },
  {
    id: "verify",
    badge: "Phase 03",
    title: "Registry, Package & MCP Verification",
    content: "Compile standalone npm bundles, validate JSX example snippets and smoke-test MCP tool resolution.",
  },
  {
    id: "ship",
    badge: "Phase 04",
    title: "Interactive Live Documentation",
    content: "Serve interactive demos, copy-ready registry snippets and accessible keyboard behaviors in light and dark themes.",
  },
]

export default function TracingBeamDemo() {
  return <TracingBeam sections={sections} maxHeight={260} className="mx-auto w-full max-w-lg" />
}
