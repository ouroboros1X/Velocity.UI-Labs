"use client"

import { useState } from "react"
import { TransferList, type TransferItem } from "@/components/spectrumui/transfer-list"

const ITEMS: readonly TransferItem[] = [
  { key: "analytics", label: "Analytics", description: "Event funnel & telemetry" },
  { key: "billing", label: "Billing API", description: "Invoices & usage metering" },
  { key: "webhooks", label: "Webhooks", description: "Signed delivery endpoints" },
  { key: "audit", label: "Audit Logs", description: "Immutable compliance trail" },
  { key: "sso", label: "SAML SSO", description: "Enterprise identity", disabled: true },
]

export default function TransferListDemo() {
  const [targetKeys, setTargetKeys] = useState<string[]>(["analytics", "webhooks"])
  return (
    <div className="mx-auto w-full max-w-2xl p-4">
      <TransferList
        dataSource={ITEMS}
        targetKeys={targetKeys}
        titles={["Available scopes", "Active scopes"]}
        onChange={(next) => setTargetKeys(next)}
      />
    </div>
  )
}
