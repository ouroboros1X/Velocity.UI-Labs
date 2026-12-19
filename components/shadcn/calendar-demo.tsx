// Adapted from shadcn/ui · registry/new-york-v4/examples/calendar-demo.tsx · see licenses/shadcn.md
"use client"

import * as React from "react"

import { Calendar } from "@/components/shadcn/calendar"

export default function CalendarDemo() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())

  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      className="rounded-md border shadow-sm"
      captionLayout="dropdown"
    />
  )
}
