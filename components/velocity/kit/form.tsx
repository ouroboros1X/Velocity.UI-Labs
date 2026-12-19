"use client"
import { useState } from "react"
import { Form, TextField, Input, Label, FieldError, Button } from "@heroui/react"
import "./kit.css"

export default function FormDemo({ title = "Validated Form" }: { title?: string }) {
  const [done, set] = useState(false)

  return (
    <section aria-label={title} className="vx-kit">
      <Form
        onSubmit={(e) => {
          e.preventDefault()
          set(true)
        }}
      >
        <TextField onChange={() => set(false)} type="email" isRequired name="email">
          <Label>Work email</Label>
          <Input placeholder="you@example.com" />
          <FieldError />
        </TextField>
        <label className="line">
          <input type="checkbox" required />I accept the invitation
        </label>
        <Button type="submit">Check details</Button>
        <output>{done ? "Details valid" : ""}</output>
      </Form>
    </section>
  )
}
