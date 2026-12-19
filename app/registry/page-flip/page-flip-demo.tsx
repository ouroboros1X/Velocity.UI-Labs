"use client"

import { PageFlip, type BookPage } from "@/components/spectrumui/page-flip"

const PAGES: readonly BookPage[] = [
  { id: "p1", tag: "Chapter I", title: "Composing Primitives", body: "Design tokens and accessible primitives compose cleanly into higher-order product workflows without coupling to internal state." },
  { id: "p2", tag: "Chapter II", title: "Motion & Restraint", body: "Canvas and CSS animations respond gracefully to pointer input, viewport visibility and reduced-motion preferences." },
  { id: "p3", tag: "Chapter III", title: "Registry & MCP", body: "A single source-of-truth registry exposes docs, copyable code and live MCP discovery across every ecosystem component." },
]

export default function PageFlipDemo() {
  return (
    <div className="w-full p-4">
      <PageFlip pages={PAGES} />
    </div>
  )
}
