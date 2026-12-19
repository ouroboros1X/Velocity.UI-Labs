"use client"
import { NumberField, Label } from "@heroui/react"
import "./kit.css"

export default function NumberFieldDemo({
  title = "Number Field",
  initialValue = 4,
}: {
  title?: string
  initialValue?: number
}) {
  return (
    <section aria-label={title} className="vx-kit">
      <NumberField minValue={1} maxValue={24} defaultValue={initialValue}>
        <Label>Seats</Label>
        <NumberField.Group>
          <NumberField.DecrementButton />
          <NumberField.Input />
          <NumberField.IncrementButton />
        </NumberField.Group>
      </NumberField>
    </section>
  )
}
