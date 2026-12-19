"use client"
import { useState } from "react"
import { CloseButton } from "@heroui/react"
import "./kit.css"

export default function CloseButtonDemo({ title = "Dismiss Button" }: { title?: string }) {
  const [open, set] = useState(true)

  return (
    <section aria-label={title} className="vx-kit">
      {open ? (
        <div className="line">
          <span>Export finished</span>
          <CloseButton aria-label="Dismiss export" onPress={() => set(false)} />
        </div>
      ) : (
        <button className="act" onClick={() => set(true)}>
          Restore status
        </button>
      )}
    </section>
  )
}
