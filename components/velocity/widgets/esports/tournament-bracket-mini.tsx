"use client"

import * as React from "react"
import { Trophy } from "lucide-react"
import { VelocityWidget, type VelocityWidgetSurface } from "../_core"
import { cn } from "@/lib/utils"

const SEMIS = [
  { id: "sf1", time: "18:00 UTC", teams: ["VEL", "ARC"], winner: "VEL" },
  { id: "sf2", time: "20:00 UTC", teams: ["NXT", "KAI"], winner: "NXT" },
]

export interface TournamentBracketMiniProps {
  surface?: VelocityWidgetSurface
  className?: string
}

export function TournamentBracketMini({ surface = "obsidian", className }: TournamentBracketMiniProps) {
  const [sf1Win, setSf1Win] = React.useState("VEL")
  const [sf2Win, setSf2Win] = React.useState("NXT")
  const [champ, setChamp] = React.useState("VEL")

  return (
    <VelocityWidget size="lg" surface={surface} className={cn("justify-between gap-4", className)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Trophy className="h-4 w-4 text-amber-400" />
          <div>
            <h3 className="text-sm font-bold">Playoff Bracket</h3>
            <p className="text-[11px] text-zinc-500">Click teams to simulate bracket winners</p>
          </div>
        </div>
        <span className="rounded-full bg-amber-400/15 px-2.5 py-1 font-mono text-[10px] font-bold text-amber-400">
          Champion: {champ}
        </span>
      </div>

      <div className="my-auto grid grid-cols-2 items-center gap-4">
        <div className="space-y-4">
          {SEMIS.map((m, mIdx) => {
            const picked = mIdx === 0 ? sf1Win : sf2Win
            const setPick = mIdx === 0 ? setSf1Win : setSf2Win
            return (
              <div key={m.id} className="space-y-1.5 rounded-2xl border border-black/[0.06] dark:border-white/[0.08] bg-zinc-50/70 dark:bg-white/[0.03] p-2.5">
                <div className="flex justify-between font-mono text-[9px] text-zinc-400">
                  <span>Semi #{mIdx + 1}</span>
                  <span>{m.time}</span>
                </div>
                {m.teams.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => { setPick(t); setChamp(t) }}
                    className={cn(
                      "flex w-full items-center justify-between rounded-xl px-2.5 py-1.5 font-mono text-xs font-bold transition",
                      picked === t ? "bg-emerald-500 text-zinc-950" : "hover:bg-zinc-200/70 dark:hover:bg-white/10",
                    )}
                  >
                    <span>{t}</span>
                    <span>{picked === t ? "WIN" : "—"}</span>
                  </button>
                ))}
              </div>
            )
          })}
        </div>

        <div className="space-y-2 rounded-2xl border border-amber-400/35 bg-amber-400/5 p-3">
          <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-400">
            Grand Final · 22:00 UTC
          </div>
          {[sf1Win, sf2Win].map((team) => (
            <button
              key={team}
              type="button"
              onClick={() => setChamp(team)}
              className={cn(
                "flex w-full items-center justify-between rounded-xl px-3 py-2 font-mono text-sm font-bold transition",
                champ === team
                  ? "bg-amber-400 text-zinc-950"
                  : "border border-black/[0.06] dark:border-white/[0.08]",
              )}
            >
              <span>{team}</span>
              <span className="text-[10px]">{champ === team ? "TROPHY" : "FINALIST"}</span>
            </button>
          ))}
        </div>
      </div>
    </VelocityWidget>
  )
}
