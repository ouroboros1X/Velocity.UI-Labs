"use client"

import { Scheduler, type SchedulerEvent } from "@/components/spectrumui/scheduler"

const INITIAL_EVENTS: readonly SchedulerEvent[] = [
  { id: "e1", title: "Design Tokens Review", dayIndex: 0, startHour: 9, endHour: 10, resourceId: "design" },
  { id: "e2", title: "MCP Schema Sync", dayIndex: 1, startHour: 11, endHour: 12, resourceId: "eng" },
  { id: "e3", title: "Registry Smoke Tests", dayIndex: 2, startHour: 14, endHour: 15, resourceId: "qa" },
  { id: "e4", title: "Component Crit", dayIndex: 3, startHour: 10, endHour: 11, resourceId: "design" },
]

export default function SchedulerDemo() {
  return (
    <div className="w-full p-3">
      <Scheduler defaultEvents={INITIAL_EVENTS} />
    </div>
  )
}
