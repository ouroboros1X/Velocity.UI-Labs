"use client"

import { useRef } from "react"
import { ConfettiCannon, type ConfettiCannonHandle } from "@/components/spectrumui/confetti-cannon"

export default function ConfettiCannonDemo() {
  const ref = useRef<ConfettiCannonHandle>(null)
  return (
    <div className="mx-auto w-full max-w-md p-4">
      <ConfettiCannon ref={ref}>
        <button
          type="button"
          onClick={() => ref.current?.fire({ x: 0.5, y: 0.65 })}
          className="rounded-xl bg-neutral-900 px-4 py-2 text-xs font-medium text-white shadow-xs hover:bg-neutral-800 dark:bg-white dark:text-neutral-950"
        >
          Launch confetti
        </button>
      </ConfettiCannon>
    </div>
  )
}
