"use client"

import { Code2, Compass, Home, Layers, Settings, Terminal } from "lucide-react"
import { DockMagnify } from "@/components/spectrumui/dock-magnify"

const items = [
  { id: "home", label: "Home", icon: <Home className="size-4" /> },
  { id: "explore", label: "Explore", icon: <Compass className="size-4" /> },
  { id: "layers", label: "Components", icon: <Layers className="size-4" /> },
  { id: "code", label: "Registry", icon: <Code2 className="size-4" /> },
  { id: "cli", label: "CLI", icon: <Terminal className="size-4" /> },
  { id: "settings", label: "Settings", icon: <Settings className="size-4" /> },
]

export default function DockMagnifyDemo() {
  return (
    <div className="flex justify-center pt-10 pb-4">
      <DockMagnify items={items} />
    </div>
  )
}
