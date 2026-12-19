"use client"

import { Bell, Folder, Search, Settings, Terminal } from "lucide-react"
import { MorphingDock, type MorphingDockItem } from "@/components/spectrumui/morphing-dock"

const ITEMS: readonly MorphingDockItem[] = [
  { id: "search", label: "Search", icon: <Search className="size-4" />, panel: <p>Jump to any component, block or registry path.</p> },
  { id: "files", label: "Files", icon: <Folder className="size-4" />, panel: <p>Browse local registry templates and source modules.</p> },
  { id: "cli", label: "CLI", icon: <Terminal className="size-4" />, panel: <p>Run npx shadcn add @spectrumui/morphing-dock</p> },
  { id: "alerts", label: "Alerts", icon: <Bell className="size-4" />, panel: <p>All 10 ecosystem audits synchronized cleanly.</p> },
  { id: "prefs", label: "Settings", icon: <Settings className="size-4" />, panel: <p>Light, dark and reduced-motion preferences active.</p> },
]

export default function MorphingDockDemo() {
  return (
    <div className="flex min-h-60 items-end justify-center p-6">
      <MorphingDock items={ITEMS} defaultActiveId="search" />
    </div>
  )
}
