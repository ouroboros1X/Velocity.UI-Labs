"use client"

import { MomentumSwirl } from "@/components/spectrumui/momentum-swirl"
import { useRef, useState } from "react"

export default function MomentumSwirlDemo() {
  const swirl = useRef<React.ElementRef<typeof MomentumSwirl>>(null)
  const [speed, setSpeed] = useState(1)
  const [arms, setArms] = useState(4)
  const [paused, setPaused] = useState(false)
  return <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-[#09090d] text-white">
    <MomentumSwirl ref={swirl} height={360} arms={arms} speed={speed} paused={paused} swirlColor="#ff6b35" glowColor="#ffd6aa" layers={18} twist={.045} aria-label="Interactive orange spiral light sculpture">
      <div className="text-center"><p className="text-xs uppercase tracking-[.22em] text-white/50">Momentum Swirl</p><h2 className="mt-2 text-3xl font-medium">Give it a spin</h2><p className="mt-2 text-sm text-white/55">Drag to wind the light into motion.</p></div>
    </MomentumSwirl>
    <div className="flex flex-wrap items-center gap-3 border-t border-white/10 p-3 text-xs text-white/75">
      <button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">{paused ? "Resume" : "Pause"}</button>
      <button type="button" onClick={() => swirl.current?.spin(1.8)} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">Spin</button>
      <button type="button" onClick={() => swirl.current?.replay()} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">Replay intro</button>
      <label className="flex items-center gap-2">Arms <input aria-label="Spiral arms" type="range" min="3" max="8" step="1" value={arms} onChange={event => setArms(Number(event.target.value))} className="w-20 accent-orange-400" /></label>
      <label className="ml-auto flex items-center gap-2">Speed <input aria-label="Swirl speed" type="range" min="0" max="2" step=".05" value={speed} onChange={event => setSpeed(Number(event.target.value))} className="w-20 accent-orange-400" /></label>
    </div>
  </div>
}
