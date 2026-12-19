"use client"
import { ListBox, Label } from "@heroui/react"
import "./kit.css"

export default function ListBoxDemo({ title = "List Box" }: { title?: string }) {
  return (
    <section aria-label={title} className="vx-kit">
      <ListBox aria-label="Destination" selectionMode="single" defaultSelectedKeys={["Oslo"]}>
        {["Paris", "Oslo", "Madrid"].map((x) => (
          <ListBox.Item key={x} id={x} textValue={x}>
            <Label>{x}</Label>
            <ListBox.ItemIndicator />
          </ListBox.Item>
        ))}
      </ListBox>
    </section>
  )
}
