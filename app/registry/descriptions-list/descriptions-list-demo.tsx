"use client"

import { DescriptionsList } from "@/components/spectrumui/descriptions-list"

export default function DescriptionsListDemo() {
  return (
    <DescriptionsList
      title="Deployment Specification"
      extra="us-east-1"
      items={[
        { label: "Status", value: "Healthy" },
        { label: "Runtime", value: "Node 24 LTS" },
        { label: "Registry Items", value: "453 primitives" },
        { label: "Bundle Mode", value: "Tree-shakable ESM" },
        { label: "Endpoint", value: "https://velocity.ui/r/registry.json", span: 2 },
      ]}
    />
  )
}
