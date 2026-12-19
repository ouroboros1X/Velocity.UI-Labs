"use client"

import * as React from "react"

export interface GlassKeysHandle {
  pulse: (x?: number, y?: number) => void
  type: (text: string) => void
  replay: () => void
}
export interface GlassKeysProps extends React.HTMLAttributes<HTMLDivElement> {
  colors?: readonly [string, string]
  backgroundColor?: string
  size?: number
  spacing?: number
  stagger?: number
  keyHeight?: number
  taper?: number
  radius?: number
  bevel?: number
  dish?: number
  legends?: boolean
  tilt?: number
  angle?: number
  centerX?: number
  centerY?: number
  ior?: number
  dispersion?: number
  density?: number
  frost?: number
  glow?: number
  backlight?: number
  intensity?: number
  lightAngle?: number
  lightSpeed?: number
  blur?: number
  focus?: number
  grain?: number
  typing?: number
  ripples?: number
  travel?: number
  interactive?: boolean
  pulse?: number
  parallax?: number
  intro?: boolean
  paused?: boolean
  quality?: number
  width?: number | string
  height?: number | string
  children?: React.ReactNode
}

const rows = [Array.from("QWERTYUIOP"), Array.from("ASDFGHJKL"), Array.from("ZXCVBNM")]
const allKeys = rows.flat()

/** A glass keyboard sculpture with physical key presses, typing, parallax and ripples. */
export const GlassKeys = React.forwardRef<GlassKeysHandle, GlassKeysProps>(function GlassKeys({
  colors = ["#5227ff", "#ff7a27"], backgroundColor = "#0a0a0a", size = .44,
  spacing = .32, stagger = 0, keyHeight = .5, taper = .72, radius = .08,
  bevel = .05, dish = .04, legends = true, tilt = 42, angle = 28,
  centerX = 0, centerY = 0, ior = 1.5, dispersion = 1.6, density = 1,
  frost = 0, glow = 1, backlight = 1, intensity = 1, lightAngle = 0,
  lightSpeed = 4, blur = .6, focus = .5, grain = .3, typing = 1,
  ripples = 7, travel = .32, interactive = true, pulse = 1, parallax = .5,
  intro = true, paused = false, quality = 1, width = "100%", height = "100%", className, style, children,
  onPointerMove, onPointerLeave, ...props
}: GlassKeysProps, ref: React.ForwardedRef<GlassKeysHandle>) {
  const root = React.useRef<HTMLDivElement>(null)
  const [pressed, setPressed] = React.useState<Set<string>>(() => new Set())
  const [waves, setWaves] = React.useState<Array<{ id: number; x: number; y: number; key?: string }>>([])
  const [introRun, setIntroRun] = React.useState(0)
  const timers = React.useRef(new Set<ReturnType<typeof setTimeout>>())
  const waveId = React.useRef(0)
  const typeIndex = React.useRef(0)

  const later = React.useCallback((fn: () => void, ms: number) => {
    const timer = setTimeout(() => { timers.current.delete(timer); fn() }, ms)
    timers.current.add(timer)
  }, [])
  const press = React.useCallback((key: string, x?: number, y?: number) => {
    if (paused || !interactive) return
    const normalized = key.toUpperCase()
    setPressed(prev => new Set(prev).add(normalized))
    const index = Math.max(0, allKeys.indexOf(normalized))
    const px = x ?? ((index % 10) + .5) / 10
    const py = y ?? (Math.floor(index / 10) + .5) / 3
    const id = ++waveId.current
    setWaves(prev => [...prev.slice(-5), { id, x: px, y: py, key: normalized }])
    later(() => setPressed(prev => { const next = new Set(prev); next.delete(normalized); return next }), Math.max(80, Math.min(800, 150 + travel * 500)))
    later(() => setWaves(prev => prev.filter(wave => wave.id !== id)), 1300)
  }, [interactive, later, paused, travel])
  const pulseAt = React.useCallback((x = .5, y = .5) => {
    const id = ++waveId.current
    setWaves(prev => [...prev.slice(-5), { id, x: Math.max(0, Math.min(1, x)), y: Math.max(0, Math.min(1, y)) }])
    later(() => setWaves(prev => prev.filter(wave => wave.id !== id)), 1300)
  }, [later])
  const typeText = React.useCallback((text: string) => {
    Array.from(text.toUpperCase()).filter(key => allKeys.includes(key)).slice(0, 24).forEach((key, index) => later(() => press(key), index * Math.max(35, 140 / Math.max(.2, typing))))
  }, [later, press, typing])

  React.useImperativeHandle(ref, () => ({
    pulse: pulseAt,
    type: typeText,
    replay: () => setIntroRun(value => value + 1),
  }), [pulseAt, typeText])

  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (paused || media.matches) return
    const keyDown = (event: KeyboardEvent) => {
      if (event.repeat || event.metaKey || event.ctrlKey || event.altKey || event.target instanceof HTMLElement && event.target.closest("input,textarea,select,[contenteditable=true]")) return
      if (allKeys.includes(event.key.toUpperCase())) press(event.key)
    }
    window.addEventListener("keydown", keyDown)
    return () => window.removeEventListener("keydown", keyDown)
  }, [paused, press])

  React.useEffect(() => {
    if (paused || typing <= 0 || !interactive || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = setInterval(() => {
      const key = allKeys[typeIndex.current++ % allKeys.length]
      press(key)
    }, Math.max(120, 1200 / Math.max(.1, typing)))
    return () => clearInterval(timer)
  }, [interactive, paused, press, typing])
  React.useEffect(() => {
    if (paused || ripples <= 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const timer = setInterval(() => pulseAt(.5, .5), Math.max(1200, ripples * 1000))
    return () => clearInterval(timer)
  }, [paused, pulseAt, ripples])
  React.useEffect(() => () => { for (const timer of timers.current) clearTimeout(timer); timers.current.clear() }, [])

  const pointer = (event: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(event)
    if (event.pointerType === "touch" || !root.current) return
    const rect = event.currentTarget.getBoundingClientRect()
    root.current.style.setProperty("--pointer-x", String((event.clientX - rect.left) / rect.width - .5))
    root.current.style.setProperty("--pointer-y", String((event.clientY - rect.top) / rect.height - .5))
    root.current.style.setProperty("--pointer-shift-x", `${((event.clientX - rect.left) / rect.width - .5) * parallax * 14}px`)
    root.current.style.setProperty("--pointer-shift-y", `${((event.clientY - rect.top) / rect.height - .5) * parallax * 8}px`)
    root.current.style.setProperty("--light-x", `${(event.clientX - rect.left) / rect.width * 100}%`)
    root.current.style.setProperty("--light-y", `${(event.clientY - rect.top) / rect.height * 100}%`)
  }
  const pointerLeave = (event: React.PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(event)
    root.current?.style.setProperty("--pointer-x", "0")
    root.current?.style.setProperty("--pointer-y", "0")
    root.current?.style.setProperty("--pointer-shift-x", "0px")
    root.current?.style.setProperty("--pointer-shift-y", "0px")
    root.current?.style.setProperty("--light-x", "50%")
    root.current?.style.setProperty("--light-y", "50%")
  }
  const glass = colors[0], light = colors[1]
  const sceneStyle = {
    "--glass-color": glass, "--glass-light": light, "--glass-bg": backgroundColor,
    "--glass-grid-width": `min(96%, ${Math.max(.18, size) * 1200}px)`, "--glass-gap": `${Math.max(0, spacing) * 14}px`,
    "--glass-height": keyHeight, "--glass-top-inset": `${Math.max(0, (1 - taper) * 50)}%`, "--glass-radius": `${Math.max(0, radius) * 100}%`, "--glass-inset-radius": `${Math.max(0, radius * .7) * 100}%`,
    "--glass-bevel-size": `${Math.max(0, bevel) * 6}px`, "--glass-dish": `${Math.max(0, dish) * 100}%`,
    "--glass-tilt": `${tilt}deg`, "--glass-angle": `${angle}deg`, "--glass-center-x": `${centerX * 100}%`,
    "--glass-center-y": `${centerY * 100}%`, "--glass-frost": `${Math.max(0, frost) * 10 * Math.max(.25, Math.min(1, quality))}px`,
    "--glass-glow-size": `${Math.max(0, glow) * 14 * Math.max(.25, Math.min(1, quality))}px`, "--glass-backlight-alpha": Math.max(0, Math.min(.45, backlight * .24)), "--glass-intensity-alpha": Math.max(0, Math.min(.65, intensity * .42)),
    "--glass-light-angle": `${lightAngle}deg`, "--glass-blur": `${Math.max(0, blur)}px`,
    "--glass-focus": focus, "--glass-grain": grain * Math.max(.25, Math.min(1, quality)), "--glass-travel": `${Math.max(0, travel) * 12}px`,
    "--glass-parallax": parallax, "--glass-quality": Math.max(.25, Math.min(1, quality)), "--pointer-shift-x": "0px", "--pointer-shift-y": "0px",
    "--pointer-x": 0, "--pointer-y": 0, "--light-x": "50%", "--light-y": "50%",
    ...style,
  } as React.CSSProperties

  return <div ref={root} className={["velocity-glass-keys", paused ? "velocity-glass-keys--paused" : "", className].filter(Boolean).join(" ")} onPointerMove={pointer} onPointerLeave={pointerLeave} style={{ width, height, minHeight: 300, ...sceneStyle }} {...props}>
    <div key={introRun} className={`velocity-glass-keys__grid${intro ? " velocity-glass-keys__grid--intro" : ""}`}>
      {rows.map((row, rowIndex) => <div className="velocity-glass-keys__row" key={rowIndex} style={{ marginLeft: `${rowIndex * stagger * 10}%` }}>
        {row.map((key, columnIndex) => <button key={key} type="button" className={`velocity-glass-keys__key${pressed.has(key) ? " velocity-glass-keys__key--pressed" : ""}`} aria-label={`Key ${key}`} onPointerDown={event => { if (!interactive) return; const rect = root.current?.getBoundingClientRect(); if (rect) press(key, (event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height) }}  style={{ animationDelay: `${intro ? (rowIndex * row.length + columnIndex) * 32 : 0}ms`, filter: `blur(${Math.abs(rowIndex / 2 - focus) * blur}px)`, "--key-depth": `${(rowIndex + 1) * .6}px`, "--key-dispersion": `${dispersion}px`, "--key-density": density, "--key-tint": `${Math.max(0, Math.min(1, density)) * 70}%`, "--key-ior": ior, "--key-refraction": `${Math.max(0, ior - 1) * Math.max(0, dispersion)}px`, "--key-light-speed": `${Math.max(.2, 360 / Math.max(.1, lightSpeed))}s` } as React.CSSProperties}>
          <span className="velocity-glass-keys__top" />
          {legends && <span className="velocity-glass-keys__legend">{key}</span>}
        </button>)}
      </div>)}
    </div>
    <div className="velocity-glass-keys__waves" aria-hidden="true">{waves.map(wave => <i key={wave.id} className="velocity-glass-keys__wave" style={{ left: `${wave.x * 100}%`, top: `${wave.y * 100}%`, animationDuration: `${Math.max(.3, 1.2 / Math.max(.1, pulse))}s` }} />)}</div>
    <div className="velocity-glass-keys__grain" aria-hidden="true" />
    {children && <div className="velocity-glass-keys__content">{children}</div>}
    <style>{`
      .velocity-glass-keys{position:relative;display:grid;place-items:center;min-height:300px;overflow:hidden;isolation:isolate;perspective:1000px;background:var(--glass-bg);touch-action:pan-y}
      .velocity-glass-keys__grid{position:relative;z-index:1;display:flex;flex-direction:column;gap:var(--glass-gap);width:var(--glass-grid-width);transform:translate(calc(var(--glass-center-x) + var(--pointer-shift-x)),calc(var(--glass-center-y) + var(--pointer-shift-y))) rotateX(var(--glass-tilt)) rotateZ(var(--glass-angle));transform-style:preserve-3d;transition:transform .25s ease-out}
      .velocity-glass-keys__row{display:flex;justify-content:center;gap:var(--glass-gap);transform-style:preserve-3d}
      .velocity-glass-keys__key{position:relative;flex:1 1 0;min-width:0;aspect-ratio:1 / var(--glass-height);appearance:none;border:1px solid rgba(255,255,255,.3);border-radius:var(--glass-radius);background:linear-gradient(145deg,color-mix(in srgb,var(--glass-color) 54%,white 46%),color-mix(in srgb,var(--glass-color) var(--key-tint),transparent));color:white;box-shadow:inset 0 1px var(--glass-bevel-size) rgba(255,255,255,.8),inset 0 -4px 10px rgba(0,0,0,.24),0 6px 0 rgba(5,6,18,.72),0 9px 16px rgba(0,0,0,.28),0 0 var(--glass-glow-size) color-mix(in srgb,var(--glass-light) 40%,transparent);backdrop-filter:blur(var(--glass-frost)) saturate(1.45);transform:translateZ(var(--key-depth)) translateY(var(--glass-rest-travel));transition:transform .14s cubic-bezier(.2,.8,.2,1),box-shadow .18s,filter .2s;cursor:pointer;overflow:hidden}
      .velocity-glass-keys__key::before{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at var(--light-x) var(--light-y),rgba(255,255,255,var(--glass-intensity-alpha)),transparent 72%);opacity:var(--glass-backlight-alpha);box-shadow:inset var(--key-refraction) 0 12px color-mix(in srgb,var(--glass-light) 22%,transparent);animation:velocity-glass-light var(--key-light-speed) ease-in-out infinite alternate;pointer-events:none}
      .velocity-glass-keys__top{position:absolute;inset:var(--glass-dish);border:1px solid rgba(255,255,255,.2);border-radius:var(--glass-inset-radius);background:linear-gradient(var(--glass-light-angle),rgba(255,255,255,.26),rgba(255,255,255,.02) 48%,rgba(0,0,0,.13));clip-path:polygon(var(--glass-top-inset) 0,calc(100% - var(--glass-top-inset)) 0,100% 100%,0 100%);pointer-events:none}
      .velocity-glass-keys__legend{position:relative;z-index:1;font:600 clamp(10px,2vw,17px)/1 ui-monospace,monospace;text-shadow:0 1px 5px rgba(0,0,0,.65);color:rgba(255,255,255,.84)}
      .velocity-glass-keys__key:hover,.velocity-glass-keys__key:focus-visible{filter:brightness(1.2);outline:2px solid color-mix(in srgb,var(--glass-light) 75%,white);outline-offset:2px}
      .velocity-glass-keys__key--pressed,.velocity-glass-keys__key:active{transform:translateZ(var(--key-depth)) translateY(calc(var(--glass-rest-travel) + var(--glass-press-offset)));box-shadow:inset 0 2px 8px rgba(0,0,0,.4),0 1px 0 rgba(255,255,255,.12),0 0 var(--glass-glow-size) var(--glass-light);filter:brightness(1.45)}
      .velocity-glass-keys__grid--intro .velocity-glass-keys__key{animation:velocity-glass-key-rise .75s cubic-bezier(.2,.75,.25,1) both}
      .velocity-glass-keys__waves{position:absolute;inset:0;z-index:2;pointer-events:none;overflow:hidden}
      .velocity-glass-keys__wave{position:absolute;width:10px;height:10px;border:1px solid color-mix(in srgb,var(--glass-light) 80%,white);border-radius:50%;transform:translate(-50%,-50%);animation:velocity-glass-wave 1.2s ease-out forwards;box-shadow:0 0 18px var(--glass-light)}
      .velocity-glass-keys__grain{position:absolute;inset:0;z-index:3;pointer-events:none;opacity:var(--glass-grain);background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.4'/%3E%3C/svg%3E");mix-blend-mode:soft-light}
      .velocity-glass-keys__content{position:absolute;inset:0;z-index:4;display:grid;place-items:center;pointer-events:none}.velocity-glass-keys__content>*{pointer-events:auto}
      .velocity-glass-keys--paused *{animation-play-state:paused!important}
      @keyframes velocity-glass-key-rise{from{opacity:0;transform:translateY(24px) translateZ(-40px)}to{opacity:1;transform:translateZ(var(--key-depth)) translateY(var(--glass-rest-travel))}}
      @keyframes velocity-glass-light{from{filter:brightness(.9) hue-rotate(0deg)}to{filter:brightness(1.12) hue-rotate(12deg)}}
      @keyframes velocity-glass-wave{0%{opacity:var(--glass-intensity-alpha);transform:translate(-50%,-50%) scale(.6)}100%{opacity:0;transform:translate(-50%,-50%) scale(38)}}
      @media(prefers-reduced-motion:reduce){.velocity-glass-keys__grid,.velocity-glass-keys__key{transition:none!important}.velocity-glass-keys__grid--intro .velocity-glass-keys__key{animation:none!important}.velocity-glass-keys__wave{animation:none!important;opacity:0}}
      @media(max-width:520px){.velocity-glass-keys__grid{width:98%;gap:calc(var(--glass-gap)*.65)}.velocity-glass-keys__row{gap:calc(var(--glass-gap)*.65)}.velocity-glass-keys__key{aspect-ratio:1.35}}
    `}</style>
  </div>
})
