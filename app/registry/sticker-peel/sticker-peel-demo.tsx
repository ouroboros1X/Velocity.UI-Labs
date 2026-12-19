"use client"
import * as React from "react"
import { StickerPeel } from "@/components/spectrumui/sticker-peel"
export default function StickerPeelDemo() {
  const [finish, setFinish] = React.useState<"matte" | "gloss" | "foil">("gloss")
  return <div className="grid justify-items-center gap-4">
    <div className="flex gap-2">{(["matte", "gloss", "foil"] as const).map(f =>
      <button key={f} type="button" aria-pressed={f === finish} onClick={() => setFinish(f)}
        className={`rounded-md border px-3 py-1 text-xs capitalize ${f === finish ? "border-orange-500 text-orange-600 dark:text-orange-400" : "border-zinc-400"}`}>{f}</button>)}</div>
    <StickerPeel key={finish} finish={finish} revealed={<span className="font-semibold">Release notes unlocked</span>}>
      <span className="rounded-full border border-current px-4 py-2 text-xl font-black tracking-tight">VELOCITY / 01</span>
    </StickerPeel>
  </div>
}
