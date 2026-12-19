"use client"

import { StatCard } from "@/components/spectrumui/stat-card"

export default function StatCardDemo() {
  return (
    <div className="flex justify-center">
      <StatCard label="Weekly Installs" value="48,920" delta="+18.4%" trend="up" />
    </div>
  )
}
