"use client"

import { VideoDialog } from "@/components/spectrumui/video-dialog"

export default function VideoDialogDemo() {
  return (
    <div className="mx-auto w-full max-w-md p-4">
      <VideoDialog title="Velocity UI Release Tour">
        <p className="text-xs font-medium text-white/80">Watch overview · 1:42</p>
      </VideoDialog>
    </div>
  )
}
