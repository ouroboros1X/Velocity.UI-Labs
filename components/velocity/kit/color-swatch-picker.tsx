"use client"
import { ColorSwatchPicker } from "@heroui/react"
import "./kit.css"

export default function ColorSwatchPickerDemo({ title = "Swatch Palette" }: { title?: string }) {
  return (
    <section aria-label={title} className="vx-kit">
      <ColorSwatchPicker aria-label="Project color" defaultValue="#197754">
        {["#197754", "#4457b7", "#ef733d", "#d33164", "#565358"].map((t) => (
          <ColorSwatchPicker.Item key={t} color={t}>
            <ColorSwatchPicker.Swatch />
            <ColorSwatchPicker.Indicator />
          </ColorSwatchPicker.Item>
        ))}
      </ColorSwatchPicker>
    </section>
  )
}
