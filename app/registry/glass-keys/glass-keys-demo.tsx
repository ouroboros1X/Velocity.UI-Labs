"use client"

import { GlassKeys, type GlassKeysHandle } from "@/components/spectrumui/glass-keys"
import { useRef, useState } from "react"

export default function GlassKeysDemo() {
  const ref = useRef<GlassKeysHandle>(null)
  const [paused, setPaused] = useState(false)
  return <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a]">
    <GlassKeys ref={ref} height={340} colors={["#34328d", "#ff8c54"]} spacing={.24} size={.38} frost={.08} grain={.08} typing={.55} ripples={0} paused={paused}>
      <div className="mt-28 px-5 text-center text-white drop-shadow-lg"><p className="text-[10px] uppercase tracking-[.25em] text-white/65">Press a key</p><h2 className="mt-2 text-2xl font-semibold">Light at your fingertips.</h2></div>
    </GlassKeys>
    <div className="flex flex-wrap items-center gap-3 border-t border-white/10 p-3 text-xs text-white/80 sm:px-4">
      <button type="button" onClick={() => ref.current?.type("VELOCITY")} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">Type VELOCITY</button>
      <button type="button" onClick={() => ref.current?.replay()} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">Replay intro</button>
      <button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">{paused ? "Resume" : "Pause"}</button>
    </div>
  </div>
}
