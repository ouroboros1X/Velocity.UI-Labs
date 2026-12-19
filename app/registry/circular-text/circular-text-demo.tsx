"use client"

import { CircularText } from "@/components/spectrumui/circular-text"

export default function CircularTextDemo() {
  return (
    <div className="flex justify-center">
      <CircularText>
        <span className="rounded-full bg-neutral-900 px-2.5 py-1 text-[10px] font-bold text-white dark:bg-neutral-100 dark:text-neutral-900">
          VUI
        </span>
      </CircularText>
    </div>
  )
}
