"use client"
import { useState } from "react"
import { ColorField, Label, ColorSwatch } from "@heroui/react"
import "./kit.css"

export default function ColorFieldDemo({
  title = "Color Field",
  initialColor = "#127c58",
}: {
  title?: string
  initialColor?: string
}) {
  const [tone, set] = useState(initialColor)

  return (
    <section aria-label={title} className="vx-kit">
      <ColorField
        defaultValue={tone}
        onChange={(v) => {
          if (v) set(v.toString("hex"))
        }}
      >
        <Label>Hex color</Label>
        <ColorField.Group>
          <ColorField.Input />
        </ColorField.Group>
      </ColorField>
      <ColorSwatch color={tone} />
    </section>
  )
}
