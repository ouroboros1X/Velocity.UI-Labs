"use client"

import * as React from "react"
import { Check } from "lucide-react"

export interface StepperWizardCardProps extends React.HTMLAttributes<HTMLDivElement> {}

const STEPS = [
  { title: "Account", desc: "Enter your workspace owner email." },
  { title: "Region", desc: "Select US-East or EU-West cluster." },
  { title: "Confirm", desc: "Review settings and initialize project." },
]

/** Multi-step interactive wizard card with numbered step track, Back/Next navigation and completion state. */
export function StepperWizardCard({ className, ...props }: StepperWizardCardProps) {
  const [step, setStep] = React.useState(0)
  const [email, setEmail] = React.useState("team@velocity.ui")
  const [region, setRegion] = React.useState("us-east-1")

  return (
    <div
      className={[
        "mx-auto w-full max-w-md space-y-4 rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        {STEPS.map((s, idx) => (
          <div key={s.title} className="flex flex-1 items-center gap-1.5">
            <span
              className={`flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                idx < step
                  ? "bg-emerald-500 text-white"
                  : idx === step
                    ? "bg-sky-500 text-white"
                    : "bg-neutral-100 text-neutral-500 dark:bg-neutral-900"
              }`}
            >
              {idx < step ? <Check className="size-3.5" /> : idx + 1}
            </span>
            <span className="truncate text-xs font-medium">{s.title}</span>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-900">
        <p className="text-xs text-neutral-500">{STEPS[step].desc}</p>
        {step === 0 ? (
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2.5 w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs outline-none dark:border-neutral-800 dark:bg-neutral-950"
          />
        ) : step === 1 ? (
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="mt-2.5 w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 text-xs dark:border-neutral-800 dark:bg-neutral-950"
          >
            <option value="us-east-1">us-east-1 (N. Virginia)</option>
            <option value="eu-west-1">eu-west-1 (Dublin)</option>
          </select>
        ) : (
          <p className="mt-2 font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            Ready: {email} @ {region}
          </p>
        )}
      </div>

      <div className="flex justify-between">
        <button
          type="button"
          disabled={step === 0}
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          className="rounded-lg border border-neutral-200 px-3 py-1.5 text-xs font-medium disabled:opacity-40 dark:border-neutral-800"
        >
          Back
        </button>
        <button
          type="button"
          onClick={() => setStep((s) => (s < 2 ? s + 1 : 0))}
          className="rounded-lg bg-neutral-900 px-3.5 py-1.5 text-xs font-semibold text-white dark:bg-neutral-100 dark:text-neutral-900"
        >
          {step === 2 ? "Restart" : "Next Step"}
        </button>
      </div>
    </div>
  )
}
