"use client"

import { useState } from "react"
import { SignaturePad } from "@/components/spectrumui/signature-pad"

export default function SignaturePadDemo() {
  const [mode, setMode] = useState<"draw" | "replay">("draw")
  return (
    <div className="mx-auto w-full max-w-md space-y-2.5 p-4">
      <div className="flex justify-end gap-1.5">
        {(["draw", "replay"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            aria-pressed={mode === m}
            className={`rounded-md px-2.5 py-1 text-xs capitalize ${
              mode === m ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-950" : "border border-neutral-200 dark:border-neutral-800"
            }`}
          >
            {m}
          </button>
        ))}
      </div>
      <SignaturePad mode={mode} />
    </div>
  )
}
