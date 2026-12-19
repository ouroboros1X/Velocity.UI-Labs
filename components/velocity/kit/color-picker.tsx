"use client"
import { ColorPicker, Label, ColorArea, ColorSlider, ColorSwatch } from "@heroui/react"
import "./kit.css"

export default function ColorPickerDemo({
  title = "Color Picker",
  initialColor = "#147858",
}: {
  title?: string
  initialColor?: string
}) {
  return (
    <section aria-label={title} className="vx-kit">
      <ColorPicker defaultValue={initialColor}>
        <ColorPicker.Trigger>
          <ColorSwatch />
          <Label>Project color</Label>
        </ColorPicker.Trigger>
        <ColorPicker.Popover>
          <ColorArea colorSpace="hsb" xChannel="saturation" yChannel="brightness">
            <ColorArea.Thumb />
          </ColorArea>
          <ColorSlider colorSpace="hsb" channel="hue">
            <ColorSlider.Track>
              <ColorSlider.Thumb />
            </ColorSlider.Track>
          </ColorSlider>
        </ColorPicker.Popover>
      </ColorPicker>
    </section>
  )
}
