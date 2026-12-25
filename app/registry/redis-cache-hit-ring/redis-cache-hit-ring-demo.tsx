"use client"

import { RedisCacheHitRing } from "@/components/velocity/widgets/database-cloud/redis-cache-hit-ring"

export default function RedisCacheHitRingDemo() {
  return (
    <div className="flex items-center justify-center p-4">
      <RedisCacheHitRing />
    </div>
  )
}
