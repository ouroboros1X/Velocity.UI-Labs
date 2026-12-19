"use client"

import * as React from "react"
import { CheckCircle2, Eye, EyeOff, ShieldCheck } from "lucide-react"

export interface PasswordGateModalProps extends React.HTMLAttributes<HTMLDivElement> {
  actionLabel?: string
  onUnlock?: () => void
}

/** Sudo privilege elevation card verifying user password with visibility toggle and 15-minute unlock confirmation. */
export function PasswordGateModal({
  actionLabel = "Confirm Destructive Action",
  onUnlock,
  className,
  ...props
}: PasswordGateModalProps) {
  const [pw, setPw] = React.useState("")
  const [show, setShow] = React.useState(false)
  const [unlocked, setUnlocked] = React.useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (pw.length < 4) return
    setUnlocked(true)
    onUnlock?.()
  }

  return (
    <div
      className={[
        "mx-auto w-full max-w-sm rounded-2xl border border-neutral-200 bg-white p-5 shadow-md dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex items-center gap-2 text-xs font-semibold text-neutral-900 dark:text-neutral-100">
        <ShieldCheck className="size-4 text-sky-500" />
        <span>Sudo Authentication</span>
      </div>
      <p className="mt-1 text-[11px] text-neutral-500">Enter your password (4+ chars) to authorize: {actionLabel}.</p>

      {unlocked ? (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs font-medium text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="size-4 shrink-0" />
          <span>Session elevated for 15 minutes.</span>
        </div>
      ) : (
        <form onSubmit={submit} className="mt-4 space-y-3">
          <div className="flex items-center rounded-xl border border-neutral-200 bg-neutral-50 px-3 py-2 dark:border-neutral-800 dark:bg-neutral-900">
            <input
              type={show ? "text" : "password"}
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              placeholder="Enter password..."
              className="w-full bg-transparent text-xs outline-none"
            />
            <button
              type="button"
              aria-label={show ? "Hide password" : "Show password"}
              onClick={() => setShow((s) => !s)}
              className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200"
            >
              {show ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
            </button>
          </div>
          <button
            type="submit"
            disabled={pw.length < 4}
            className="w-full rounded-xl bg-neutral-900 py-2 text-xs font-semibold text-white transition hover:bg-neutral-800 disabled:opacity-40 dark:bg-neutral-100 dark:text-neutral-900"
          >
            Unlock Session
          </button>
        </form>
      )}
    </div>
  )
}
