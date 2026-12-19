"use client"

import * as React from "react"
import { FileText, Plus, Trash2, UploadCloud } from "lucide-react"

export interface UploadQueueItem {
  id: string
  name: string
  size: string
  progress: number
}

export interface FileUploadQueueProps extends React.HTMLAttributes<HTMLDivElement> {}

const INITIAL_FILES: UploadQueueItem[] = [
  { id: "1", name: "design-tokens.json", size: "18 KB", progress: 100 },
  { id: "2", name: "hero-shader.tsx", size: "6.4 KB", progress: 68 },
]

/** Interactive file upload queue supporting simulated drops, progress bars and file removal. */
export function FileUploadQueue({ className, ...props }: FileUploadQueueProps) {
  const [files, setFiles] = React.useState<UploadQueueItem[]>(INITIAL_FILES)

  const addSample = () => {
    const idx = files.length + 1
    setFiles((prev) => [...prev, { id: String(Date.now()), name: `component-${idx}.tsx`, size: "4.2 KB", progress: 100 }])
  }

  return (
    <div
      className={[
        "mx-auto w-full max-w-md space-y-3 rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <button
        type="button"
        onClick={addSample}
        className="flex w-full flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed border-neutral-300 bg-neutral-50/70 py-5 text-center transition hover:border-sky-500 hover:bg-sky-500/5 dark:border-neutral-700 dark:bg-neutral-900/40"
      >
        <UploadCloud className="size-5 text-sky-500" />
        <span className="text-xs font-semibold text-neutral-800 dark:text-neutral-200">Click to queue sample asset</span>
        <span className="inline-flex items-center gap-1 text-[10px] text-neutral-500">
          <Plus className="size-3" /> TSX, JSON or SVG up to 10MB
        </span>
      </button>

      <ul className="space-y-2">
        {files.map((f) => (
          <li key={f.id} className="rounded-xl border border-neutral-200 p-2.5 dark:border-neutral-800">
            <div className="flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 truncate">
                <FileText className="size-3.5 shrink-0 text-sky-500" />
                <span className="truncate font-medium">{f.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] text-neutral-500">{f.size}</span>
                <button
                  type="button"
                  aria-label={`Remove ${f.name}`}
                  onClick={() => setFiles((prev) => prev.filter((x) => x.id !== f.id))}
                  className="text-neutral-400 hover:text-rose-500"
                >
                  <Trash2 className="size-3.5" />
                </button>
              </div>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-900">
              <div className="h-full bg-sky-500 transition-all" style={{ width: `${f.progress}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
