"use client"

import * as React from "react"
import { Bell, CheckCheck } from "lucide-react"

export type NotificationCenterBlockVariant = "Inbox" | "Compact"

export interface NotificationCenterBlockProps {
  variant?: NotificationCenterBlockVariant
  className?: string
}

const INITIAL = [
  { id: "1", title: "Registry build passed", time: "2m ago", unread: true },
  { id: "2", title: "Aria invited you to Velocity Pro", time: "18m ago", unread: true },
  { id: "3", title: "Monthly usage report ready", time: "2h ago", unread: false },
]

/** Interactive notification inbox with All/Unread filters, read toggles and Mark All Read action. */
export function NotificationCenterBlock({ variant = "Inbox", className }: NotificationCenterBlockProps) {
  const [items, setItems] = React.useState(INITIAL)
  const [filter, setFilter] = React.useState<"all" | "unread">("all")

  const shown = filter === "unread" ? items.filter((i) => i.unread) : items
  const unreadCount = items.filter((i) => i.unread).length

  return (
    <section
      className={[
        "mx-auto w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex items-center justify-between border-b border-neutral-200 pb-3 dark:border-neutral-800">
        <div className="flex items-center gap-2 text-xs font-bold">
          <Bell className="size-4 text-sky-500" />
          <span>Notifications ({unreadCount}) · {variant}</span>
        </div>
        <button
          type="button"
          onClick={() => setItems((prev) => prev.map((x) => ({ ...x, unread: false })))}
          className="inline-flex items-center gap-1 text-[11px] font-medium text-sky-600 hover:underline dark:text-sky-400"
        >
          <CheckCheck className="size-3.5" />
          Mark all read
        </button>
      </div>

      <div className="mt-2.5 flex gap-1.5">
        {(["all", "unread"] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium capitalize ${
              filter === f
                ? "bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900"
                : "text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-900"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <ul className="mt-3 space-y-1.5">
        {shown.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => setItems((prev) => prev.map((x) => (x.id === item.id ? { ...x, unread: !x.unread } : x)))}
              className="flex w-full items-center justify-between rounded-xl border border-neutral-200/80 px-3 py-2.5 text-left text-xs hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-900"
            >
              <div className="flex items-center gap-2">
                <span className={`size-2 rounded-full ${item.unread ? "bg-sky-500" : "bg-transparent"}`} />
                <span className={item.unread ? "font-semibold" : "text-neutral-500"}>{item.title}</span>
              </div>
              <span className="text-[10px] text-neutral-400">{item.time}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
