"use client"
import { useState } from "react"
import { TagGroup, Tag, Label } from "@heroui/react"
import "./kit.css"

export default function TagGroupDemo({ title = "Tag Group" }: { title?: string }) {
  const initial = ["React", "Design", "Motion"]
  const [tags, set] = useState(initial)

  return (
    <section aria-label={title} className="vx-kit">
      <TagGroup onRemove={(keys) => set(tags.filter((t) => !keys.has(t)))}>
        <Label>Topics</Label>
        <TagGroup.List>
          {tags.map((t) => (
            <Tag key={t} id={t} textValue={t}>
              {t}
              <Tag.RemoveButton />
            </Tag>
          ))}
        </TagGroup.List>
      </TagGroup>
      <button className="act" onClick={() => set(initial)}>
        Restore
      </button>
    </section>
  )
}
