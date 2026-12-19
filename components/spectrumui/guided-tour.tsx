"use client"

import * as React from "react"
import { ArrowLeft, ArrowRight, X } from "lucide-react"

export interface TourStep {
  id: string
  targetId: string
  title: string
  description: string
  placement?: "top" | "bottom"
}

export interface GuidedTourProps {
  steps: readonly TourStep[]
  open: boolean
  currentStep?: number
  defaultStep?: number
  onStepChange?: (index: number) => void
  onClose?: () => void
  onFinish?: () => void
  containerRef?: React.RefObject<HTMLElement | null>
}

/** Interactive spotlight coachmark tour highlighting target DOM elements with step controls and keyboard navigation. */
export function GuidedTour({
  steps,
  open,
  currentStep,
  defaultStep = 0,
  onStepChange,
  onClose,
  onFinish,
  containerRef,
}: GuidedTourProps) {
  const [internalStep, setInternalStep] = React.useState(defaultStep)
  const index = currentStep !== undefined ? currentStep : internalStep
  const step = steps[index]
  const [rect, setRect] = React.useState<{ left: number; top: number; width: number; height: number } | null>(null)

  const measure = React.useCallback(() => {
    if (!open || !step) {
      setRect(null)
      return
    }
    const target = document.getElementById(step.targetId)
    if (!target) {
      setRect(null)
      return
    }
    const tr = target.getBoundingClientRect()
    const cr = containerRef?.current?.getBoundingClientRect()
    if (cr) {
      setRect({ left: tr.left - cr.left, top: tr.top - cr.top, width: tr.width, height: tr.height })
    } else {
      setRect({ left: tr.left, top: tr.top, width: tr.width, height: tr.height })
    }
  }, [open, step, containerRef])

  React.useEffect(() => {
    measure()
    if (!open) return
    window.addEventListener("resize", measure)
    window.addEventListener("scroll", measure, true)
    return () => {
      window.removeEventListener("resize", measure)
      window.removeEventListener("scroll", measure, true)
    }
  }, [measure, open])

  const goTo = React.useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(steps.length - 1, next))
      if (currentStep === undefined) setInternalStep(clamped)
      onStepChange?.(clamped)
    },
    [currentStep, onStepChange, steps.length],
  )

  React.useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose?.()
      else if (e.key === "ArrowRight") {
        if (index < steps.length - 1) goTo(index + 1)
        else {
          onFinish?.()
          onClose?.()
        }
      } else if (e.key === "ArrowLeft" && index > 0) {
        goTo(index - 1)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, index, steps.length, goTo, onClose, onFinish])

  if (!open || !step || !rect) return null

  const positionClass = containerRef ? "absolute" : "fixed"
  const pad = 6
  const placeTop = step.placement === "top" || (!step.placement && rect.top > 180)

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label={`Guided tour step ${index + 1} of ${steps.length}: ${step.title}`}
      className={`${positionClass} inset-0 z-50 pointer-events-auto`}
    >
      {/* Dimmed spotlight ring */}
      <div
        aria-hidden="true"
        style={{
          left: rect.left - pad,
          top: rect.top - pad,
          width: rect.width + pad * 2,
          height: rect.height + pad * 2,
          boxShadow: "0 0 0 9999px rgba(0, 0, 0, 0.55)",
        }}
        className="pointer-events-none absolute rounded-xl ring-2 ring-white transition-all duration-200 dark:ring-sky-400"
      />

      {/* Popover card */}
      <div
        style={{
          left: Math.max(12, rect.left),
          top: placeTop ? Math.max(12, rect.top - pad - 138) : rect.top + rect.height + pad + 12,
        }}
        className="absolute w-72 rounded-xl border border-neutral-200 bg-white p-3.5 text-neutral-900 shadow-xl dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100"
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="text-[10.5px] font-medium uppercase tracking-wider text-neutral-400">
              Step {index + 1} of {steps.length}
            </span>
            <h4 className="mt-0.5 text-xs font-semibold">{step.title}</h4>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close tour"
            className="rounded p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700 dark:hover:bg-neutral-800 dark:hover:text-neutral-200"
          >
            <X className="size-3.5" />
          </button>
        </div>

        <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">{step.description}</p>

        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="flex gap-1" aria-hidden="true">
            {steps.map((s, i) => (
              <span
                key={s.id}
                className={`h-1.5 rounded-full transition-all ${i === index ? "w-4 bg-neutral-900 dark:bg-white" : "w-1.5 bg-neutral-300 dark:bg-neutral-700"}`}
              />
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            {index > 0 ? (
              <button
                type="button"
                onClick={() => goTo(index - 1)}
                className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 px-2 py-1 text-[11px] hover:bg-neutral-100 dark:border-neutral-800 dark:hover:bg-neutral-900"
              >
                <ArrowLeft className="size-3" /> Back
              </button>
            ) : null}
            {index < steps.length - 1 ? (
              <button
                type="button"
                onClick={() => goTo(index + 1)}
                className="inline-flex items-center gap-1 rounded-lg bg-neutral-900 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
              >
                Next <ArrowRight className="size-3" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onFinish?.()
                  onClose?.()
                }}
                className="rounded-lg bg-neutral-900 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
              >
                Done
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
