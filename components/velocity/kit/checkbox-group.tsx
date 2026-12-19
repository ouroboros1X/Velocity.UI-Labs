"use client"
import { Checkbox, CheckboxGroup, Label } from "@heroui/react"
import "./kit.css"

export default function CheckboxGroupDemo({ title = "Checklist" }: { title?: string }) {
  return (
    <section aria-label={title} className="vx-kit">
      <CheckboxGroup defaultValue={["Alerts"]}>
        <Label>{title}</Label>
        {["Alerts", "Invoices", "Tips"].map((t) => (
          <Checkbox key={t} value={t}>
            <Checkbox.Control>
              <Checkbox.Indicator />
            </Checkbox.Control>
            <Checkbox.Content>{t}</Checkbox.Content>
          </Checkbox>
        ))}
      </CheckboxGroup>
    </section>
  )
}
