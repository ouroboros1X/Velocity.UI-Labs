"use client"

import { RisingInk } from "@/components/spectrumui/rising-ink"

export default function RisingInkDemo() {
  return <div className="flex min-h-64 items-center justify-center px-6 py-10 text-center text-4xl font-bold tracking-tight text-neutral-950 dark:text-white sm:text-6xl">
    <RisingInk text="Raise the standard." colors={["#fed7aa", "#ea580c"]} />
  </div>
}
