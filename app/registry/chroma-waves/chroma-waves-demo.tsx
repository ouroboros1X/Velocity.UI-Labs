"use client"

import { ChromaWaves } from "@/components/spectrumui/chroma-waves"
import { useState } from "react"

export default function ChromaWavesDemo() {
  const [mode, setMode] = useState<"waves" | "loops" | "minimal" | "liquid" | "shader" | "watercolor">("waves")
  const [paused, setPaused] = useState(false)
  const [speed, setSpeed] = useState(.5)
  const [rippleSpeed, setRippleSpeed] = useState(4)
  const [shaderScale, setShaderScale] = useState(2)
  const [shaderComplexity, setShaderComplexity] = useState(.55)
  const [shaderRotation, setShaderRotation] = useState(0)
  return <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-[#11101a]">
    <ChromaWaves mode={mode} height={300} backgroundColor="#11101a" color="#f3edff" glowColor="#6f57ec" chromaShift={0.5} loopColors={["#42e9ff", "#ff70ca"]} speed={mode === "loops" ? speed : .5} paused={paused} ringCount={8} intensity={.62} rippleSpeed={rippleSpeed} rippleFrequency={26} rippleThickness={.18} rippleSoftness={.025} rippleGain={1.25} rippleHotColor="#a5f3fc" cursorFollow={.9} shaderScale={shaderScale} shaderComplexity={shaderComplexity} shaderRotation={shaderRotation} shaderColors={["#5227ff", "#7548ff", "#9a68ff", "#c88cff", "#6f7cff", "#39b9ff", "#7be7ed", "#161522"]} watercolorColors={["#f5a3bb", "#6688ec"]} watercolorScale={.85} watercolorOctaves={6} liquidWaveSpeed={mode === "liquid" ? speed : 1.5} liquidWaveSize={5} liquidDistortionType="plasma" liquidColors={["#f8fdff", "#53677f", "#0b1423"]}>
      <div className="max-w-sm px-6 text-center text-white"><p className="text-xs uppercase tracking-[.22em] text-white/60">{mode === "loops" ? "Color loops" : mode === "minimal" ? "Minimal ripple" : mode === "liquid" ? "Radial liquid" : mode === "shader" ? "Shader waves" : mode === "watercolor" ? "Watercolor" : "Color in motion"}</p><h2 className="mt-3 text-3xl font-semibold">A little more vivid.</h2><p className="mt-2 text-sm text-white/60">{mode === "loops" ? "Click anywhere to send a pulse." : mode === "minimal" ? "Fine concentric rings follow the pointer." : mode === "liquid" ? "Distorted liquid rings catch the light." : mode === "shader" ? "Layered color bands flow across the canvas." : mode === "watercolor" ? "Soft pigment fields pool and drift like wet paint." : "Prismatic radial waves respond to your pointer."}</p></div>
    </ChromaWaves>
    <div className="flex flex-wrap items-center gap-2 border-t border-white/10 px-3 py-3 text-xs text-white/80 sm:px-4">
      <button type="button" onClick={() => setMode(value => value === "waves" ? "loops" : value === "loops" ? "minimal" : value === "minimal" ? "liquid" : value === "liquid" ? "shader" : value === "shader" ? "watercolor" : "waves")} className="rounded-lg border border-white/15 px-3 py-2 transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300">Mode: {mode === "waves" ? "Chroma waves" : mode === "loops" ? "Color loops" : mode === "minimal" ? "Minimal ripple" : mode === "liquid" ? "Radial liquid" : mode === "shader" ? "Shader waves" : "Watercolor"}</button>
      <button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused} className="rounded-lg border border-white/15 px-3 py-2 transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300">{paused ? "Resume" : "Pause"}</button>
      {mode === "shader" && <><label className="flex items-center gap-2">Scale <input aria-label="Shader wave scale" type="range" min="0.5" max="4" step="0.1" value={shaderScale} onChange={event => setShaderScale(Number(event.target.value))} className="w-20 accent-cyan-300" /></label><label className="flex items-center gap-2">Complexity <input aria-label="Shader wave complexity" type="range" min="0" max="1" step="0.05" value={shaderComplexity} onChange={event => setShaderComplexity(Number(event.target.value))} className="w-20 accent-cyan-300" /></label><label className="flex items-center gap-2">Rotation <input aria-label="Shader wave rotation" type="range" min="-90" max="90" step="1" value={shaderRotation} onChange={event => setShaderRotation(Number(event.target.value))} className="w-20 accent-cyan-300" /></label></>}
      <label className="ml-auto flex items-center gap-2">Speed <input aria-label="Animation speed" type="range" min="0" max={mode === "minimal" ? "8" : "1.5"} step="0.05" value={mode === "minimal" ? rippleSpeed : speed} onChange={event => mode === "minimal" ? setRippleSpeed(Number(event.target.value)) : setSpeed(Number(event.target.value))} className="w-24 accent-cyan-300" /></label>
    </div>
  </div>
}
