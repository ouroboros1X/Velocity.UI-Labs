"use client"
import { ColorArea } from "@heroui/react"
import "./kit.css"

export default function ColorAreaDemo({
  title = "Color Area",
  initialColor = "#199d78",
}: {
  title?: string
  initialColor?: string
}) {
  return (
    <section aria-label={title} className="vx-kit">
      <ColorArea
        aria-label="Saturation and brightness"
        defaultValue={initialColor}
        colorSpace="hsb"
        xChannel="saturation"
        yChannel="brightness"
      >
        <ColorArea.Thumb />
      </ColorArea>
    </section>
  )
}
