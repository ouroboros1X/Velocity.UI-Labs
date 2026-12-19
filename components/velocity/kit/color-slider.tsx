"use client"
import { ColorSlider } from "@heroui/react"
import "./kit.css"

export default function ColorSliderDemo({
  title = "Color Slider",
  initialColor = "#775523",
}: {
  title?: string
  initialColor?: string
}) {
  return (
    <section aria-label={title} className="vx-kit">
      <ColorSlider aria-label="Hue" defaultValue={initialColor} colorSpace="hsb" channel="hue">
        <ColorSlider.Track>
          <ColorSlider.Thumb />
        </ColorSlider.Track>
      </ColorSlider>
    </section>
  )
}
