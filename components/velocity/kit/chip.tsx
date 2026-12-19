"use client"
import { useState } from "react"
import { Chip } from "@heroui/react"
import "./kit.css"

export default function ChipDemo({ title = "Removable" }: { title?: string }) {
  const [on, set] = useState(true)

  return (
    <section aria-label={title} className="vx-kit">
      {on ? (
        <Chip>
          Open issues
          <button aria-label="Remove filter" onClick={() => set(false)}>
            {" "}
            ×
          </button>
        </Chip>
      ) : (
        <button className="act" onClick={() => set(true)}>
          Add filter
        </button>
      )}
    </section>
  )
}
