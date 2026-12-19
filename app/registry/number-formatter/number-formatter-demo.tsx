"use client"

import { NumberFormatter } from "@/components/spectrumui/number-formatter"

export default function NumberFormatterDemo() {
  return (
    <div className="mx-auto grid w-full max-w-md grid-cols-3 gap-3 text-center">
      <div className="rounded-xl border border-neutral-200 bg-white p-3 dark:border-neutral-800 dark:bg-neutral-950">
        <p className="text-[10px] uppercase text-neutral-500">Currency</p>
        <NumberFormatter value={12490.5} styleFormat="currency" currency="USD" className="mt-1 block text-base font-bold" />
      </div>
      <div className="rounded-xl border border-neutral-200 bg-white p-3 dark:border-neutral-800 dark:bg-neutral-950">
        <p className="text-[10px] uppercase text-neutral-500">Compact</p>
        <NumberFormatter value={2450000} notation="compact" className="mt-1 block text-base font-bold" />
      </div>
      <div className="rounded-xl border border-neutral-200 bg-white p-3 dark:border-neutral-800 dark:bg-neutral-950">
        <p className="text-[10px] uppercase text-neutral-500">Percent</p>
        <NumberFormatter value={0.994} styleFormat="percent" maximumFractionDigits={1} className="mt-1 block text-base font-bold" />
      </div>
    </div>
  )
}
