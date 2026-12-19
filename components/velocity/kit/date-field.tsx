"use client"
import { DateField, Label } from "@heroui/react"
import "./kit.css"

export default function DateFieldDemo({ title = "Segments" }: { title?: string }) {
  return (
    <section aria-label={title} className="vx-kit">
      <DateField>
        <Label>Release date</Label>
        <DateField.Group>
          <DateField.Input>{(s) => <DateField.Segment segment={s} />}</DateField.Input>
        </DateField.Group>
      </DateField>
    </section>
  )
}
