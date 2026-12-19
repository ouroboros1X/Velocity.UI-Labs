"use client"
import { ScrollShadow } from "@heroui/react"
import "./kit.css"

export default function ScrollShadowDemo({ title = "Edge shadows" }: { title?: string }) {
  return (
    <section aria-label={title} className="vx-kit">
      <ScrollShadow tabIndex={0} style={{ height: 172 }}>
        {Array.from({ length: 12 }, (_, i) => (
          <p className="row" key={i}>
            Chapter {i + 1}
          </p>
        ))}
      </ScrollShadow>
    </section>
  )
}
