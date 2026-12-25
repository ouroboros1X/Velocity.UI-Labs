"use client"

import { CiPipelineStatus } from "@/components/velocity/widgets/developer/ci-pipeline-status"

export default function CiPipelineStatusDemo() {
  return (
    <div className="flex items-center justify-center p-4">
      <CiPipelineStatus />
    </div>
  )
}
