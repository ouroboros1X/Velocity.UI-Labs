"use client";

import React, { useState } from "react";
import { Bell } from "lucide-react";

export interface NotificationBellPopoverProps {
  className?: string;
}

export function NotificationBellPopover({ className = "" }: NotificationBellPopoverProps) {
  const [open, setOpen] = useState(true);
  const [items, setItems] = useState([
    { id: 1, title: "Batch 6 verified cleanly", time: "2m ago", unread: true },
    { id: 2, title: "MCP registry updated", time: "18m ago", unread: true },
  ]);

  const unreadCount = items.filter((i) => i.unread).length;
  const markAllRead = () => setItems((prev) => prev.map((i) => ({ ...i, unread: false })));

  return (
    <div className={`w-full max-w-xs space-y-2 text-xs ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="relative inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2 font-medium shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
      >
        <Bell className="h-3.5 w-3.5" />
        <span>Notifications</span>
        {unreadCount > 0 && (
          <span className="rounded-full bg-indigo-600 px-1.5 py-0.5 font-mono text-[10px] text-white">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="rounded-2xl border border-zinc-200 bg-white p-3 shadow-lg dark:border-zinc-800 dark:bg-zinc-950">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-semibold text-zinc-900 dark:text-zinc-100">Inbox</span>
            <button
              type="button"
              onClick={markAllRead}
              className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400"
            >
              Mark all read
            </button>
          </div>
          <div className="space-y-1.5">
            {items.map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-xl bg-zinc-50 px-2.5 py-2 dark:bg-zinc-900">
                <div className="flex items-center gap-2">
                  <span className={`h-1.5 w-1.5 rounded-full ${item.unread ? "bg-indigo-500" : "bg-transparent"}`} />
                  <span className="text-zinc-800 dark:text-zinc-200">{item.title}</span>
                </div>
                <span className="font-mono text-[10px] text-zinc-400">{item.time}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
