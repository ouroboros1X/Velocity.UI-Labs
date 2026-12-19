"use client"

import * as React from "react"
import { Play, X } from "lucide-react"

export interface VideoDialogProps extends React.HTMLAttributes<HTMLDivElement> {
  thumbnailSrc?: string
  thumbnailAlt?: string
  videoSrc?: string
  title?: string
  aspectClassName?: string
  renderPlayer?: () => React.ReactNode
}

/** Accessible hero video preview trigger opening a modal playback dialog with Escape dismissal. */
export function VideoDialog({
  thumbnailSrc,
  thumbnailAlt = "Video preview thumbnail",
  videoSrc,
  title = "Product walkthrough",
  aspectClassName = "aspect-video",
  renderPlayer,
  className,
  children,
  ...props
}: VideoDialogProps) {
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <div className={["relative w-full", className].filter(Boolean).join(" ")} {...props}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Play ${title}`}
        className={[
          "group relative flex w-full items-center justify-center overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-900 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 dark:border-neutral-800",
          aspectClassName,
        ].join(" ")}
      >
        {thumbnailSrc ? (
          <img
            src={thumbnailSrc}
            alt={thumbnailAlt}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-950" />
        )}
        <div className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/35" />
        <span className="relative z-10 flex size-16 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white shadow-lg backdrop-blur-md transition-transform duration-200 group-hover:scale-110">
          <Play className="ml-0.5 size-6 fill-current" aria-hidden="true" />
        </span>
        {children ? <div className="absolute bottom-3 left-4 right-4 z-10 text-left text-white">{children}</div> : null}
      </button>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-white/15 bg-neutral-950 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-xs text-white">
              <span className="font-medium">{title}</span>
              <button
                type="button"
                aria-label="Close video dialog"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1 text-white/70 hover:bg-white/10 hover:text-white"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              {renderPlayer ? (
                renderPlayer()
              ) : videoSrc ? (
                <video src={videoSrc} controls autoPlay className="h-full w-full" />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-white/80">
                  <Play className="size-10 opacity-60" />
                  <p className="text-sm font-medium">{title}</p>
                  <p className="text-xs text-white/50">Provide videoSrc or renderPlayer to stream media inside this dialog.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
