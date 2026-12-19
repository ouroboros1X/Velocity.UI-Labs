"use client"

import * as React from "react"
import { Calendar, ChevronLeft, ChevronRight, Plus, Trash2 } from "lucide-react"

export type SchedulerView = "day" | "week" | "agenda" | "timeline"

export interface SchedulerResource {
  id: string
  name: string
  color?: string
}

export interface SchedulerEvent {
  id: string
  title: string
  dayIndex: number // 0 = Mon .. 6 = Sun
  startHour: number // e.g. 9.5 = 09:30
  endHour: number
  resourceId?: string
  color?: string
}

export interface SchedulerProps extends React.HTMLAttributes<HTMLDivElement> {
  events?: readonly SchedulerEvent[]
  defaultEvents?: readonly SchedulerEvent[]
  resources?: readonly SchedulerResource[]
  defaultView?: SchedulerView
  onEventsChange?: (events: SchedulerEvent[]) => void
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17]
const PALETTE = [
  "bg-sky-500/15 border-sky-500/40 text-sky-900 dark:text-sky-200",
  "bg-violet-500/15 border-violet-500/40 text-violet-900 dark:text-violet-200",
  "bg-emerald-500/15 border-emerald-500/40 text-emerald-900 dark:text-emerald-200",
  "bg-amber-500/15 border-amber-500/40 text-amber-900 dark:text-amber-200",
]

function formatHour(h: number) {
  const hr = Math.floor(h)
  const mins = Math.round((h - hr) * 60)
  return `${String(hr).padStart(2, "0")}:${String(mins).padStart(2, "0")}`
}

/** Interactive multi-view calendar and resource scheduler with Day, Week, Agenda and Timeline views. */
export function Scheduler({
  events,
  defaultEvents = [],
  resources = [
    { id: "design", name: "Design Studio" },
    { id: "eng", name: "Platform Team" },
    { id: "qa", name: "Release Desk" },
  ],
  defaultView = "week",
  onEventsChange,
  className,
  ...props
}: SchedulerProps) {
  const [view, setView] = React.useState<SchedulerView>(defaultView)
  const [activeDay, setActiveDay] = React.useState(0)
  const [internalEvents, setInternalEvents] = React.useState<SchedulerEvent[]>([...defaultEvents])
  const [draftTitle, setDraftTitle] = React.useState("")
  const [draftSlot, setDraftSlot] = React.useState<{ dayIndex: number; startHour: number; resourceId?: string } | null>(null)
  const [selectedId, setSelectedId] = React.useState<string | null>(null)

  const list = events !== undefined ? [...events] : internalEvents

  const commit = (next: SchedulerEvent[]) => {
    if (events === undefined) setInternalEvents(next)
    onEventsChange?.(next)
  }

  const addDraftEvent = (e: React.FormEvent) => {
    e.preventDefault()
    if (!draftSlot || !draftTitle.trim()) return
    const nextEvent: SchedulerEvent = {
      id: `evt-${Date.now()}`,
      title: draftTitle.trim(),
      dayIndex: draftSlot.dayIndex,
      startHour: draftSlot.startHour,
      endHour: Math.min(18, draftSlot.startHour + 1),
      resourceId: draftSlot.resourceId ?? resources[0]?.id,
      color: PALETTE[list.length % PALETTE.length],
    }
    commit([...list, nextEvent])
    setDraftTitle("")
    setDraftSlot(null)
  }

  const deleteEvent = (id: string) => {
    commit(list.filter((e) => e.id !== id))
    if (selectedId === id) setSelectedId(null)
  }

  const visibleDays = view === "day" ? [activeDay] : [0, 1, 2, 3, 4]

  return (
    <div
      className={[
        "w-full overflow-hidden rounded-xl border border-neutral-200 bg-white text-neutral-900 shadow-xs dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 px-3.5 py-2.5 dark:border-neutral-800">
        <div className="flex items-center gap-2">
          <Calendar className="size-4 text-neutral-500" aria-hidden="true" />
          <span className="text-xs font-semibold">Workspace Schedule</span>
          {view === "day" ? (
            <div className="ml-2 inline-flex items-center gap-1 rounded-lg border border-neutral-200 px-1.5 py-0.5 text-[11px] dark:border-neutral-800">
              <button
                type="button"
                aria-label="Previous day"
                onClick={() => setActiveDay((d) => (d + 6) % 7)}
                className="rounded p-0.5 hover:bg-neutral-100 dark:hover:bg-neutral-800"
              >
                <ChevronLeft className="size-3.5" />
              </button>
              <span className="w-8 text-center font-medium">{DAYS[activeDay]}</span>
              <button
                type="button"
                aria-label="Next day"
                onClick={() => setActiveDay((d) => (d + 1) % 7)}
                className="rounded p-0.5 hover:bg-neutral-100 dark:hover:bg-neutral-800"
              >
                <ChevronRight className="size-3.5" />
              </button>
            </div>
          ) : null}
        </div>

        <div className="flex items-center gap-1" role="tablist" aria-label="Scheduler views">
          {(["day", "week", "timeline", "agenda"] as const).map((v) => (
            <button
              key={v}
              type="button"
              role="tab"
              aria-selected={view === v}
              onClick={() => setView(v)}
              className={[
                "rounded-md px-2.5 py-1 text-[11px] font-medium capitalize transition-colors",
                view === v
                  ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-950"
                  : "text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-900",
              ].join(" ")}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      {draftSlot ? (
        <form
          onSubmit={addDraftEvent}
          className="flex flex-wrap items-center gap-2 border-b border-neutral-200 bg-neutral-50 px-3.5 py-2 dark:border-neutral-800 dark:bg-neutral-900"
        >
          <span className="text-[11px] font-medium text-neutral-500">
            New on {DAYS[draftSlot.dayIndex]} at {formatHour(draftSlot.startHour)}:
          </span>
          <input
            type="text"
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            placeholder="Event title..."
            autoFocus
            className="min-w-40 flex-1 rounded-md border border-neutral-300 bg-white px-2.5 py-1 text-xs outline-none dark:border-neutral-700 dark:bg-neutral-950"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1 rounded-md bg-neutral-900 px-2.5 py-1 text-[11px] font-medium text-white dark:bg-white dark:text-neutral-950"
          >
            <Plus className="size-3" /> Add
          </button>
          <button
            type="button"
            onClick={() => setDraftSlot(null)}
            className="rounded-md px-2 py-1 text-[11px] text-neutral-500 hover:bg-neutral-200/70 dark:hover:bg-neutral-800"
          >
            Cancel
          </button>
        </form>
      ) : null}

      {view === "agenda" ? (
        <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
          {list.length === 0 ? (
            <p className="py-10 text-center text-xs text-neutral-500">No scheduled events.</p>
          ) : (
            [...list]
              .sort((a, b) => a.dayIndex - b.dayIndex || a.startHour - b.startHour)
              .map((evt) => (
                <div key={evt.id} className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs">
                  <div className="flex items-center gap-3">
                    <span className="w-10 font-mono text-[11px] font-medium text-neutral-500">{DAYS[evt.dayIndex]}</span>
                    <span className="font-mono text-[11px] text-neutral-500">
                      {formatHour(evt.startHour)}–{formatHour(evt.endHour)}
                    </span>
                    <span className="font-medium">{evt.title}</span>
                  </div>
                  <button
                    type="button"
                    aria-label={`Delete ${evt.title}`}
                    onClick={() => deleteEvent(evt.id)}
                    className="rounded p-1 text-neutral-400 hover:bg-neutral-100 hover:text-rose-500 dark:hover:bg-neutral-900"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              ))
          )}
        </div>
      ) : view === "timeline" ? (
        <div className="overflow-x-auto">
          <div className="min-w-[540px]">
            <div className="grid grid-cols-[120px_repeat(10,minmax(0,1fr))] border-b border-neutral-200 bg-neutral-50/70 text-[10.5px] font-medium text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900/50">
              <div className="px-3 py-2">Resource</div>
              {HOURS.map((h) => (
                <div key={h} className="border-l border-neutral-200 px-1.5 py-2 text-center font-mono dark:border-neutral-800">
                  {h}:00
                </div>
              ))}
            </div>
            {resources.map((res) => {
              const resEvents = list.filter((e) => (e.resourceId ?? resources[0]?.id) === res.id)
              return (
                <div key={res.id} className="grid grid-cols-[120px_repeat(10,minmax(0,1fr))] border-b border-neutral-200 last:border-b-0 dark:border-neutral-800">
                  <div className="flex items-center px-3 py-3 text-xs font-medium">{res.name}</div>
                  {HOURS.map((h) => {
                    const hit = resEvents.find((e) => Math.floor(e.startHour) === h)
                    return (
                      <div
                        key={h}
                        onClick={() => !hit && setDraftSlot({ dayIndex: activeDay, startHour: h, resourceId: res.id })}
                        className="relative min-h-11 cursor-pointer border-l border-neutral-200 p-1 hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-900/50"
                      >
                        {hit ? (
                          <div
                            className={`flex items-center justify-between gap-1 rounded border px-1.5 py-1 text-[10px] font-medium ${hit.color ?? PALETTE[0]}`}
                          >
                            <span className="truncate">{hit.title}</span>
                          </div>
                        ) : null}
                      </div>
                    )
                  })}
                </div>
              )
            })}
          </div>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <div className="min-w-[520px]">
            <div
              className="grid border-b border-neutral-200 bg-neutral-50/70 text-xs font-medium dark:border-neutral-800 dark:bg-neutral-900/50"
              style={{ gridTemplateColumns: `64px repeat(${visibleDays.length}, minmax(0, 1fr))` }}
            >
              <div className="px-2 py-2 text-[10.5px] text-neutral-400">Time</div>
              {visibleDays.map((d) => (
                <div key={d} className="border-l border-neutral-200 px-2.5 py-2 text-center dark:border-neutral-800">
                  {DAYS[d]}
                </div>
              ))}
            </div>
            <div className="max-h-72 overflow-y-auto divide-y divide-neutral-200 dark:divide-neutral-800">
              {HOURS.map((h) => (
                <div
                  key={h}
                  className="grid"
                  style={{ gridTemplateColumns: `64px repeat(${visibleDays.length}, minmax(0, 1fr))` }}
                >
                  <div className="px-2 py-2 font-mono text-[10.5px] text-neutral-400">{formatHour(h)}</div>
                  {visibleDays.map((d) => {
                    const slotEvents = list.filter((e) => e.dayIndex === d && Math.floor(e.startHour) === h)
                    return (
                      <div
                        key={d}
                        onClick={() => slotEvents.length === 0 && setDraftSlot({ dayIndex: d, startHour: h })}
                        className="min-h-11 cursor-pointer space-y-1 border-l border-neutral-200 p-1 hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-900/40"
                      >
                        {slotEvents.map((evt) => (
                          <div
                            key={evt.id}
                            onClick={(e) => {
                              e.stopPropagation()
                              setSelectedId(selectedId === evt.id ? null : evt.id)
                            }}
                            className={`flex items-center justify-between gap-1 rounded border px-1.5 py-1 text-[10.5px] font-medium ${evt.color ?? PALETTE[0]}`}
                          >
                            <span className="truncate">{evt.title}</span>
                            {selectedId === evt.id ? (
                              <button
                                type="button"
                                aria-label={`Delete ${evt.title}`}
                                onClick={(e) => {
                                  e.stopPropagation()
                                  deleteEvent(evt.id)
                                }}
                                className="shrink-0 opacity-75 hover:opacity-100"
                              >
                                <Trash2 className="size-3" />
                              </button>
                            ) : null}
                          </div>
                        ))}
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
