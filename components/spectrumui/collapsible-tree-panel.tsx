"use client"

import * as React from "react"
import { ChevronRight, FileCode2, Folder, FolderOpen } from "lucide-react"

export interface CollapsibleTreePanelProps {
  className?: string
}

const TREE = [
  {
    name: "components",
    children: ["button.tsx", "dialog.tsx", "tilt-card.tsx"],
  },
  {
    name: "registry",
    children: ["registry.json", "index.ts"],
  },
]

export function CollapsibleTreePanel({ className = "" }: CollapsibleTreePanelProps) {
  const [openFolders, setOpenFolders] = React.useState<string[]>(["components"])
  const [activeFile, setActiveFile] = React.useState("tilt-card.tsx")

  const toggle = (name: string) => {
    setOpenFolders((prev) => (prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]))
  }

  return (
    <div className={`w-full max-w-xs rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 text-xs shadow-sm ${className}`}>
      {TREE.map((folder) => {
        const isOpen = openFolders.includes(folder.name)
        return (
          <div key={folder.name} className="mb-1">
            <button
              type="button"
              onClick={() => toggle(folder.name)}
              className="flex w-full items-center gap-1.5 rounded-lg px-2 py-1.5 font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900"
            >
              <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isOpen ? "rotate-90" : ""}`} />
              {isOpen ? <FolderOpen className="w-3.5 h-3.5 text-emerald-500" /> : <Folder className="w-3.5 h-3.5 text-zinc-400" />}
              <span>{folder.name}</span>
            </button>
            {isOpen && (
              <div className="ml-5 mt-0.5 space-y-0.5 border-l border-zinc-200 dark:border-zinc-800 pl-2">
                {folder.children.map((file) => (
                  <button
                    key={file}
                    type="button"
                    onClick={() => setActiveFile(file)}
                    className={`flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-left ${
                      activeFile === file
                        ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold"
                        : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                    }`}
                  >
                    <FileCode2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{file}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
