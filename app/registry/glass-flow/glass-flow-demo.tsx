"use client"

import { GlassFlow } from "@/components/spectrumui/glass-flow"
import { useState } from "react"

export default function GlassFlowDemo() {
  const [profile, setProfile] = useState<"fluted" | "reeded" | "prism">("fluted")
  const [paused, setPaused] = useState(false)
  const [mode, setMode] = useState<"media" | "liquid">("media")
  const profiles = ["fluted", "reeded", "prism"] as const
  return <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-950">
    <GlassFlow mode={mode} imageSrc="/product/product3.jpg" profile={profile} height={320} stripeCount={7} refraction={.09} chromaticAberration={.3} frostAmount={.06} edgeBrightness={.22} waveAmount={.2} liquidColors={["#5c51e8", "#ed78d0"]} texture={.8} swirl={.55} interactive autoplay paused={paused}>
      <div className="max-w-md px-6 text-center text-white"><p className="text-xs uppercase tracking-[.24em] text-white/60">Light through glass</p><h2 className="mt-3 text-3xl font-semibold">A softer point of view.</h2><p className="mt-2 text-sm text-white/65">Move the pointer to catch the light.</p></div>
    </GlassFlow>
    <div className="flex flex-wrap items-center gap-3 border-t border-white/10 p-3 text-xs text-white/80 sm:px-4">
      <button type="button" onClick={() => setMode(value => value === "media" ? "liquid" : "media")} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">Mode: {mode}</button>
      <button type="button" onClick={() => setProfile(value => profiles[(profiles.indexOf(value) + 1) % profiles.length])} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">Profile: {profile}</button>
      <button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused} className="rounded-lg border border-white/15 px-3 py-2 hover:bg-white/10">{paused ? "Resume" : "Pause"}</button>
      <span className="ml-auto text-white/50">Image, video and motion controls</span>
    </div>
  </div>
}
