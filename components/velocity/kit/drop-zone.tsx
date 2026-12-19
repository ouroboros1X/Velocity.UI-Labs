"use client"
import { useState } from "react"
import "./kit.css"

export default function DropZoneDemo({ title = "File Drop Zone" }: { title?: string }) {
  const [files, set] = useState<File[]>([])
  function add(list: FileList | null) {
    if (list) set((old) => [...old, ...Array.from(list)])
  }

  return (
    <section aria-label={title} className="vx-kit">
      <label
        className="drop"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault()
          add(e.dataTransfer.files)
        }}
      >
        Drop files here or choose files
        <input
          className="sr-only"
          type="file"
          multiple
          onChange={(e) => {
            add(e.target.files)
            e.target.value = ""
          }}
        />
      </label>
      {files.map((f, i) => (
        <div key={i} className="line">
          {f.name}
          <button className="act" onClick={() => set(files.filter((_, j) => j !== i))}>
            Remove
          </button>
        </div>
      ))}
    </section>
  )
}
