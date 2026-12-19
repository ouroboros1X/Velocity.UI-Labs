"use client"

import * as React from "react"
import { Check, Copy, MailCheck, RefreshCw } from "lucide-react"

export interface OtpDeliveredCardProps extends React.HTMLAttributes<HTMLDivElement> {
  recipient?: string
  initialCode?: string
  ttlSeconds?: number
}

/** Animated OTP delivery card displaying a 6-digit passcode with live expiry countdown, copy trigger and resend action. */
export function OtpDeliveredCard({
  recipient = "alex@velocity.ui",
  initialCode = "482915",
  ttlSeconds = 45,
  className,
  ...props
}: OtpDeliveredCardProps) {
  const [code, setCode] = React.useState(initialCode)
  const [secondsLeft, setSecondsLeft] = React.useState(ttlSeconds)
  const [copied, setCopied] = React.useState(false)

  React.useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [])

  const resend = () => {
    const next = String(Math.floor(100000 + Math.random() * 900000))
    setCode(next)
    setSecondsLeft(ttlSeconds)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1400)
    } catch {
      setCopied(true)
    }
  }

  return (
    <div
      className={[
        "mx-auto w-full max-w-sm rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
          <MailCheck className="size-3" />
          OTP Delivered
        </span>
        <span className="font-mono text-[11px] text-neutral-500">
          Expires in {secondsLeft}s
        </span>
      </div>

      <p className="mt-3 text-xs text-neutral-600 dark:text-neutral-400">
        Verification code sent to <strong className="text-neutral-900 dark:text-neutral-100">{recipient}</strong>
      </p>

      <div className="my-4 grid grid-cols-6 gap-1.5">
        {code.split("").map((digit, idx) => (
          <div
            key={`${idx}-${digit}`}
            className="flex h-11 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 font-mono text-base font-bold text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100"
          >
            {digit}
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={copy}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-neutral-900 px-3 py-2 text-xs font-semibold text-white hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900"
        >
          {copied ? <Check className="size-3.5 text-emerald-400" /> : <Copy className="size-3.5" />}
          {copied ? "Copied Code" : "Copy Code"}
        </button>
        <button
          type="button"
          onClick={resend}
          className="inline-flex items-center gap-1 rounded-xl border border-neutral-200 px-3 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900"
        >
          <RefreshCw className="size-3.5" />
          Resend
        </button>
      </div>
    </div>
  )
}
