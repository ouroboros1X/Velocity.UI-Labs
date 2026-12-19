"use client"

import { useState } from "react"
import { FileTree, type FileTreeNode } from "@/components/spectrumui/file-tree"

const FILES: readonly FileTreeNode[] = [
  {
    id: "src",
    name: "src",
    type: "folder",
    children: [
      {
        id: "components",
        name: "components",
        type: "folder",
        children: [
          { id: "button", name: "button.tsx", type: "file", status: "modified", additions: 18, deletions: 4 },
          { id: "tree", name: "file-tree.tsx", type: "file", status: "created", additions: 142 },
        ],
      },
      { id: "utils", name: "utils.ts", type: "file", status: "read" },
    ],
  },
  { id: "pkg", name: "package.json", type: "file", status: "modified", additions: 2, deletions: 1 },
  { id: "legacy", name: "legacy-helper.ts", type: "file", status: "deleted", deletions: 39 },
]

export default function FileTreeDemo() {
  const [selected, setSelected] = useState("tree")
  return (
    <div className="mx-auto w-full max-w-md space-y-2 p-4">
      <FileTree nodes={FILES} selectedId={selected} onSelect={(node) => setSelected(node.id)} />
      <p className="text-xs text-neutral-500">Selected: {selected}</p>
    </div>
  )
}
