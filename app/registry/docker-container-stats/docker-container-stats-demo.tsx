"use client"

import { DockerContainerStats } from "@/components/velocity/widgets/system/docker-container-stats"

export default function DockerContainerStatsDemo() {
  return (
    <div className="flex items-center justify-center p-4">
      <DockerContainerStats />
    </div>
  )
}
