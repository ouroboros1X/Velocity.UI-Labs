"use client"

import * as React from "react"
import { Droplets, Sprout, Check } from "lucide-react"
import {
  VelocityWidget,
  VelocityWidgetBadge,
  type VelocityWidgetSurface,
} from "../_core"
import { cn } from "@/lib/utils"

interface PlantItem {
  id: string
  name: string
  room: string
  dueLabel: string
  watered: boolean
}

const INITIAL_PLANTS: PlantItem[] = [
  { id: "pl1", name: "Monstera Deliciosa", room: "Studio", dueLabel: "Due today", watered: false },
  { id: "pl2", name: "Fiddle Leaf Fig", room: "Lounge", dueLabel: "In 2 days", watered: true },
  { id: "pl3", name: "Snake Plant", room: "Office", dueLabel: "In 5 days", watered: true },
]

export interface PlantWateringReminderProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function PlantWateringReminder({
  surface = "obsidian",
  className,
}: PlantWateringReminderProps) {
  const [plants, setPlants] = React.useState(INITIAL_PLANTS)

  const toggleWater = (id: string) => {
    setPlants((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              watered: !p.watered,
              dueLabel: !p.watered ? "Watered just now" : "Due today",
            }
          : p
      )
    )
  }

  const pending = plants.filter((p) => !p.watered).length

  return (
    <VelocityWidget
      size="md"
      surface={surface}
      className={cn("p-4 justify-between", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-neutral-400">
          <Sprout className="size-3.5 text-emerald-400" />
          <span>Plant Care</span>
        </div>
        <VelocityWidgetBadge
          className={
            pending > 0
              ? "text-amber-400 border-amber-500/25 bg-amber-500/10"
              : "text-emerald-400 border-emerald-500/25 bg-emerald-500/10"
          }
        >
          {pending > 0 ? `${pending} thirsty` : "All hydrated"}
        </VelocityWidgetBadge>
      </div>

      <div className="mt-2 space-y-1.5">
        {plants.map((plant) => (
          <div
            key={plant.id}
            className="flex items-center justify-between gap-2 rounded-xl border border-black/[0.06] dark:border-white/[0.07] bg-black/[0.02] dark:bg-white/[0.03] px-3 py-1.5"
          >
            <div className="min-w-0">
              <div className="text-xs font-medium text-neutral-900 dark:text-white truncate">
                {plant.name}
              </div>
              <div className="text-[10px] text-neutral-400">
                {plant.room} · {plant.dueLabel}
              </div>
            </div>
            <button
              type="button"
              onClick={() => toggleWater(plant.id)}
              className={cn(
                "inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[10px] font-semibold transition-colors shrink-0",
                plant.watered
                  ? "bg-emerald-500/15 text-emerald-400"
                  : "bg-sky-500/20 text-sky-400 hover:bg-sky-500/30"
              )}
            >
              {plant.watered ? (
                <>
                  <Check className="size-3" />
                  Done
                </>
              ) : (
                <>
                  <Droplets className="size-3" />
                  Water
                </>
              )}
            </button>
          </div>
        ))}
      </div>
    </VelocityWidget>
  )
}
