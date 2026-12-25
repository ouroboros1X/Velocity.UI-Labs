"use client"
import * as React from "react"

export function SliderStepTicks() {
  const [step, setStep] = React.useState(2)
  const steps = ["1x", "2x", "4x", "8x", "16x"]
  return (
    <div className="w-full max-w-xs space-y-2.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-xs text-zinc-950 dark:text-zinc-50">
      <div className="flex justify-between"><span className="text-zinc-500">Concurrency</span><span className="font-mono font-bold">{steps[step]}</span></div>
      <input type="range" min={0} max={4} step={1} value={step} aria-label="Concurrency step" onChange={(e) => setStep(Number(e.target.value))} className="w-full accent-zinc-900 dark:accent-zinc-100" />
      <div className="flex justify-between font-mono text-[10px] text-zinc-400">
        {steps.map((s, i) => <button key={s} type="button" onClick={() => setStep(i)} className={step === i ? "font-bold text-emerald-500" : ""}>{s}</button>)}
      </div>
    </div>
  )
}
