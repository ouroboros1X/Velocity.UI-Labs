"use client"

import { useState } from "react"
import { Cascader, type CascaderOption } from "@/components/spectrumui/cascader"

const REGIONS: readonly CascaderOption[] = [
  {
    value: "us",
    label: "United States",
    children: [
      {
        value: "west",
        label: "West Coast",
        children: [
          { value: "sfo", label: "San Francisco" },
          { value: "sea", label: "Seattle" },
        ],
      },
      {
        value: "east",
        label: "East Coast",
        children: [
          { value: "nyc", label: "New York" },
          { value: "bos", label: "Boston" },
        ],
      },
    ],
  },
  {
    value: "eu",
    label: "Europe",
    children: [
      {
        value: "de",
        label: "Germany",
        children: [
          { value: "ber", label: "Berlin" },
          { value: "mun", label: "Munich" },
        ],
      },
      {
        value: "uk",
        label: "United Kingdom",
        children: [{ value: "lon", label: "London" }],
      },
    ],
  },
]

export default function CascaderDemo() {
  const [path, setPath] = useState<string[]>(["us", "west", "sfo"])
  return (
    <div className="mx-auto flex min-h-72 w-full max-w-md flex-col gap-3 p-4">
      <Cascader options={REGIONS} value={path} onChange={(next) => setPath(next)} />
      <p className="font-mono text-xs text-neutral-500">Path: {path.join(" -> ") || "(none)"}</p>
    </div>
  )
}
