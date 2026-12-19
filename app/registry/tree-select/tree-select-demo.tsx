"use client"

import { useState } from "react"
import { TreeSelect, type TreeSelectNode } from "@/components/spectrumui/tree-select"

const TREE: readonly TreeSelectNode[] = [
  {
    value: "eng",
    label: "Engineering",
    children: [
      { value: "fe", label: "Frontend UI" },
      { value: "be", label: "Platform API" },
      { value: "ml", label: "AI Inference" },
    ],
  },
  {
    value: "design",
    label: "Design",
    children: [
      { value: "tokens", label: "Design Tokens" },
      { value: "motion", label: "Motion Systems" },
    ],
  },
]

export default function TreeSelectDemo() {
  const [values, setValues] = useState<string[]>(["fe", "tokens"])
  return (
    <div className="mx-auto flex min-h-72 w-full max-w-md flex-col gap-3 p-4">
      <TreeSelect treeData={TREE} value={values} onChange={setValues} />
      <p className="font-mono text-xs text-neutral-500">Selected: {values.join(", ") || "none"}</p>
    </div>
  )
}
