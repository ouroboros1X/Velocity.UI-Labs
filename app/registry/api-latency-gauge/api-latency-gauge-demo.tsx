"use client"

import { ApiLatencyGauge } from "@/components/velocity/widgets/system/api-latency-gauge"

export default function ApiLatencyGaugeDemo() {
  return (
    <div className="flex items-center justify-center p-4">
      <ApiLatencyGauge />
    </div>
  )
}
