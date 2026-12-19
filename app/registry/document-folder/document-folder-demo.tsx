"use client"

import * as React from "react"
import { DocumentFolder } from "@/components/spectrumui/document-folder"

const pages = [
  { id: "brief", title: "Brief", content: <p>Design a quieter reading view with adjustable text and line length.</p> },
  { id: "notes", title: "Review notes", content: <p>Check contrast in both themes and test navigation using the keyboard.</p> },
  { id: "handoff", title: "Handoff", content: <p>Bundle the reading settings with the example page and usage guide.</p> },
]

export default function DocumentFolderDemo() {
  const [side, setSide] = React.useState(false)

  return (
    <div className="mx-auto grid w-full max-w-xl gap-4 p-2">
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={side} onChange={event => setSide(event.target.checked)} />
        Use side hinge
      </label>
      <DocumentFolder label="Reader project" pages={pages} hinge={side ? "side" : "bottom"} />
    </div>
  )
}
