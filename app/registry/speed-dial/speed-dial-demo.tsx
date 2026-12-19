"use client"

import * as React from "react"
import { Copy, Download, Share2, Sparkles } from "lucide-react"
import { SpeedDial } from "@/components/spectrumui/speed-dial"

export default function SpeedDialDemo() {
  const [lastAction, setLastAction] = React.useState("Open the action menu")

  return (
    <div className="flex h-60 w-full flex-col items-center justify-end gap-4 rounded-2xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-900/50">
      <p className="text-xs text-neutral-600 dark:text-neutral-400">{lastAction}</p>
      <SpeedDial
        actions={[
          { id: "ai", label: "Generate variant", icon: <Sparkles className="size-4" />, onSelect: () => setLastAction("Selected: Generate variant") },
          { id: "copy", label: "Copy TSX", icon: <Copy className="size-4" />, onSelect: () => setLastAction("Selected: Copy TSX") },
          { id: "share", label: "Share link", icon: <Share2 className="size-4" />, onSelect: () => setLastAction("Selected: Share link") },
          { id: "download", label: "Download JSON", icon: <Download className="size-4" />, onSelect: () => setLastAction("Selected: Download JSON") },
        ]}
      />
    </div>
  )
}
