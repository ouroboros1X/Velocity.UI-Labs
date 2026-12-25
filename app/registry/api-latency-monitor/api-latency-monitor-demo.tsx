"use client"

import { ApiLatencyMonitor } from "@/components/velocity/widgets/developer/api-latency-monitor"

export default function ApiLatencyMonitorDemo() {
  return (
    <div className="flex items-center justify-center p-4">
      <ApiLatencyMonitor />
    </div>
  )
}
