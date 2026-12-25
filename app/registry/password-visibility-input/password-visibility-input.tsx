"use client"

import * as React from "react"
import { Eye, EyeOff } from "lucide-react"

export function PasswordVisibilityInput() {
  const [val, setVal] = React.useState("Vel0city!2026")
  const [show, setShow] = React.useState(false)

  const score = [val.length >= 8, /[A-Z]/.test(val), /[0-9]/.test(val), /[^A-Za-z0-9]/.test(val)].filter(Boolean).length

  return (
    <div className="w-full max-w-sm space-y-2.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-zinc-950 dark:text-zinc-50">
      <div className="flex items-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2">
        <input
          type={show ? "text" : "password"}
          value={val}
          onChange={(e) => setVal(e.target.value)}
          aria-label="Password"
          className="w-full bg-transparent text-xs outline-none"
        />
        <button type="button" aria-label={show ? "Hide password" : "Show password"} onClick={() => setShow((s) => !s)}>
          {show ? <EyeOff className="h-3.5 w-3.5 text-zinc-500" /> : <Eye className="h-3.5 w-3.5 text-zinc-500" />}
        </button>
      </div>
      <div className="grid grid-cols-4 gap-1">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className={`h-1 rounded-full ${score >= i ? "bg-emerald-500" : "bg-zinc-200 dark:bg-zinc-800"}`} />
        ))}
      </div>
      <div className="text-[11px] text-zinc-500">Strength: {score}/4 criteria met</div>
    </div>
  )
}
