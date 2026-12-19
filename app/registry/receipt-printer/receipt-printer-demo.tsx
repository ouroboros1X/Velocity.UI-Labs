"use client"

import { ReceiptPrinter } from "@/components/spectrumui/receipt-printer"

export default function ReceiptPrinterDemo() {
  return (
    <ReceiptPrinter
      merchant="VELOCITY UI LABS"
      receiptId="#VX-2026"
      items={[
        { label: "Component Registry", amount: "$0.00" },
        { label: "MCP Discovery Server", amount: "$0.00" },
        { label: "Zero-Copy Shaders", amount: "$0.00" },
        { label: "TypeScript Types", amount: "INCLUDED" },
      ]}
      total="$0.00 MIT"
    />
  )
}
