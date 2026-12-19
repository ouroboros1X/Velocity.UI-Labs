"use client"
import { TimeField, Label } from "@heroui/react"
import "./kit.css"

export default function TimeFieldDemo({ title = "Time Field" }: { title?: string }) {
  return (
    <section aria-label={title} className="vx-kit">
      <TimeField>
        <Label>Local time</Label>
        <TimeField.Group>
          <TimeField.Input>{(s) => <TimeField.Segment segment={s} />}</TimeField.Input>
        </TimeField.Group>
      </TimeField>
    </section>
  )
}
