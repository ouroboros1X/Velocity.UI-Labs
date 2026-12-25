"use client"
import * as React from "react"

export default function EnterpriseLegalFooterBlock({ variant = "Default" }: { variant?: string }) {
  return (
    <footer data-variant={variant} className="mx-auto w-full max-w-5xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-xs text-zinc-500 space-y-3">
      <div className="flex flex-wrap justify-between gap-4 text-zinc-950 dark:text-zinc-50 font-semibold">
        <span>Velocity UI Enterprise</span>
        <div className="flex gap-4 font-normal text-zinc-500">
          <span>SOC2 Type II</span>
          <span>GDPR</span>
          <span>DPA</span>
          <span>Security</span>
        </div>
      </div>
      <div className="border-t border-zinc-200 dark:border-zinc-800 pt-3">
        © 2026 Velocity UI. Designed and developed by Vinayak Dhemare. All rights reserved.
      </div>
    </footer>
  )
}
