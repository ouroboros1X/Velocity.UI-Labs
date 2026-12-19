"use client"

import * as React from "react"
import { PreloaderSuite, type PreloaderStyle } from "@/components/spectrumui/preloader-suite"

const styles: PreloaderStyle[] = ["counter", "curtain", "pulse", "terminal"]

export default function PreloaderSuiteDemo() {
  const [variant, setVariant] = React.useState<PreloaderStyle>("counter")

  return (
    <div className="flex w-full flex-col items-center gap-3">
      <div className="flex flex-wrap justify-center gap-1.5">
        {styles.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setVariant(s)}
            className={`rounded-full px-3 py-1 text-xs font-medium capitalize transition ${
              variant === s
                ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                : "border border-neutral-200 bg-white text-neutral-600 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300"
            }`}
          >
            {s}
          </button>
        ))}
      </div>
      <PreloaderSuite variant={variant} />
    </div>
  )
}
