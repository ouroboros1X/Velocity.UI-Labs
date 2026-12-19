"use client"

import * as React from "react"

export type AlbumRailItem = { src: string; alt: string; title?: string; subtitle?: string; href?: string }
export type AlbumRailHandle = { next: () => void; previous: () => void; goTo: (index: number) => void; play: () => void; stop: () => void }
export interface AlbumRailProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  items: AlbumRailItem[]; startIndex?: number; visible?: number; fan?: number; spread?: number; backgroundColor?: string; accentColor?: string; vinylColor?: string
  vinyl?: boolean; autoplay?: boolean; interval?: number; pauseOnHover?: boolean; loop?: boolean; draggable?: boolean; wheel?: boolean; captions?: boolean; controls?: boolean; paused?: boolean
  onIndexChange?: (index: number) => void; onSelect?: (item: AlbumRailItem, index: number) => void; onPlayChange?: (index: number, playing: boolean) => void
}

/** A responsive fan of album sleeves with draggable selection and a playable vinyl reveal. */
export const AlbumRail = React.forwardRef<AlbumRailHandle, AlbumRailProps>(function AlbumRail({
  items, startIndex = 0, visible = 3, fan = 7, spread = 108, backgroundColor = "transparent", accentColor = "#ff7547", vinylColor = "#17171c",
  vinyl = true, autoplay = false, interval = 4000, pauseOnHover = true, loop = true, draggable = true, wheel = true, captions = true, controls = true, paused = false,
  className, style, onIndexChange, onSelect, onPlayChange, onPointerDown, onPointerUp, ...props
}, ref) {
  const count = items.length
  const [index, setIndex] = React.useState(() => count ? Math.max(0, Math.min(count - 1, startIndex)) : 0)
  const [playing, setPlaying] = React.useState(false)
  const [hovered, setHovered] = React.useState(false)
  const drag = React.useRef<{ x: number; last: number; at: number; moved: boolean } | null>(null)
  const ignoreClick = React.useRef(false)
  const root = React.useRef<HTMLDivElement>(null)
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const reducedMotion = React.useRef(false)
  const reducedPref = React.useRef<MediaQueryList | null>(null)
  React.useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    reducedPref.current = media
    reducedMotion.current = media.matches
    const sync = () => { reducedMotion.current = media.matches; if (media.matches && playing) setPlaying(false) }
    media.addEventListener("change", sync)
    return () => media.removeEventListener("change", sync)
  }, [playing])
  const goTo = React.useCallback((next: number) => {
    if (!count) return
    const target = loop ? (next % count + count) % count : Math.max(0, Math.min(count - 1, next))
    if (index !== target) { setPlaying(false); onPlayChange?.(index, false); setIndex(target); onIndexChange?.(target) }
  }, [count, loop, index, onIndexChange, onPlayChange])
  const stop = React.useCallback(() => { setPlaying(false); onPlayChange?.(index, false) }, [index, onPlayChange])
  const play = React.useCallback(() => { if (!count) return; onSelect?.(items[index], index); if (vinyl) { const next = !playing; setPlaying(next); onPlayChange?.(index, next) } else if (items[index]?.href) window.location.assign(items[index].href!) }, [count, index, items, onPlayChange, onSelect, playing, vinyl])
  React.useImperativeHandle(ref, () => ({ next: () => goTo(index + 1), previous: () => goTo(index - 1), goTo, play, stop }), [goTo, index, play, stop])
  React.useEffect(() => { if (!autoplay || paused || playing || (pauseOnHover && hovered) || count < 2) return; timer.current = setTimeout(() => goTo(index + 1), Math.max(1000, interval)); return () => { if (timer.current) clearTimeout(timer.current) } }, [autoplay, paused, playing, pauseOnHover, hovered, count, interval, goTo, index])
  React.useEffect(() => { if (paused && playing) stop() }, [paused, playing, stop])
  React.useEffect(() => () => { if (timer.current) clearTimeout(timer.current) }, [])
  const offset = (itemIndex: number) => { let d = itemIndex - index; if (loop && count > 2) { if (d > count / 2) d -= count; if (d < -count / 2) d += count } return d }
  const onDown = (event: React.PointerEvent<HTMLDivElement>) => { onPointerDown?.(event); if (!draggable || event.button !== 0) return; drag.current = { x: event.clientX, last: event.clientX, at: performance.now(), moved: false }; event.currentTarget.setPointerCapture(event.pointerId) }
  const onMove = (event: React.PointerEvent<HTMLDivElement>) => { const current = drag.current; if (!current) return; if (Math.abs(event.clientX - current.x) > 7) current.moved = true; current.last = event.clientX }
  const onUp = (event: React.PointerEvent<HTMLDivElement>) => { onPointerUp?.(event); const current = drag.current; if (!current) return; drag.current = null; if (current.moved) { ignoreClick.current = true; requestAnimationFrame(() => { ignoreClick.current = false }); const velocity = (event.clientX - current.x) / Math.max(1, performance.now() - current.at); const steps = Math.max(1, Math.min(visible, Math.round(Math.abs(event.clientX - current.x) / 95) + (Math.abs(velocity) > .7 ? 1 : 0))); goTo(index + (event.clientX < current.x ? steps : -steps)) } }
  const cancelDrag = () => { drag.current = null }
  const onWheel = (event: React.WheelEvent<HTMLDivElement>) => { if (!wheel || Math.abs(event.deltaX) < Math.abs(event.deltaY)) return; event.preventDefault(); goTo(index + (event.deltaX > 0 ? 1 : -1)) }
  const active = items[index]
  return <section ref={root} className={`velocity-album-rail ${className ?? ""}`} style={{ background: backgroundColor, "--album-accent": accentColor, "--album-vinyl": vinylColor, ...style } as React.CSSProperties} onPointerEnter={() => setHovered(true)} onPointerLeave={() => setHovered(false)} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={cancelDrag} onWheel={onWheel} aria-label="Album rail" {...props}>
    <div className="velocity-album-rail__stage" role="listbox" aria-label="Albums" aria-activedescendant={active ? `album-${index}` : undefined} tabIndex={0} onKeyDown={event => { if (event.key === "ArrowRight") goTo(index + 1); if (event.key === "ArrowLeft") goTo(index - 1); if (event.key === "Enter" || event.key === " ") { event.preventDefault(); play() } }}>
      {items.map((item, itemIndex) => { const d = offset(itemIndex), distance = Math.abs(d), shown = distance <= Math.max(1, Math.min(5, visible)); return <button key={`${item.src}-${itemIndex}`} id={`album-${itemIndex}`} type="button" role="option" aria-selected={itemIndex === index} aria-label={`${item.title ?? item.alt}${item.subtitle ? `, ${item.subtitle}` : ""}`} className={`velocity-album-rail__sleeve ${itemIndex === index ? "is-active" : ""}`} onClick={() => { if (ignoreClick.current) return; if (itemIndex !== index) goTo(itemIndex); else play() }} style={{ "--album-offset": d, "--album-distance": distance, "--album-angle": `${d * Math.min(16, fan)}deg`, "--album-x": `${d * spread}px`, "--album-z": distance === 0 ? 50 : -distance * 42, "--album-opacity": shown ? Math.max(.22, 1 - distance * .2) : 0, "--album-visible": shown ? 1 : 0, zIndex: 20 - distance } as React.CSSProperties} tabIndex={itemIndex === index ? 0 : -1}>
          <img src={item.src} alt={item.alt} draggable={false} />
          {vinyl && <span className={`velocity-album-rail__record ${playing && itemIndex === index ? "is-playing" : ""}`} aria-hidden="true"><i /></span>}
        </button> })}
      {active && vinyl && <button className="velocity-album-rail__play" type="button" aria-label={playing ? "Stop record" : `Play ${active.title ?? "record"}`} onClick={event => { event.stopPropagation(); playing ? stop() : play() }}>{playing ? "Ⅱ" : "▶"}</button>}
    </div>
    {captions && active && <div className="velocity-album-rail__caption" aria-live="polite"><strong>{active.title ?? active.alt}</strong>{active.subtitle && <span>{active.subtitle}</span>}</div>}
    {controls && count > 1 && <div className="velocity-album-rail__controls"><button type="button" aria-label="Previous album" onClick={() => goTo(index - 1)}>←</button><div className="velocity-album-rail__ticks" role="group" aria-label="Choose album">{items.map((item, i) => <button key={i} type="button" aria-label={`Go to ${item.title ?? `album ${i + 1}`}`} aria-current={i === index ? "true" : undefined} onClick={() => goTo(i)} />)}</div><button type="button" aria-label="Next album" onClick={() => goTo(index + 1)}>→</button></div>}
    <style>{`
      .velocity-album-rail{--album-accent:#ff7547;--album-vinyl:#17171c;position:relative;display:flex;min-height:390px;width:100%;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;color:inherit;touch-action:pan-y;user-select:none}
      .velocity-album-rail__stage{position:relative;display:grid;width:100%;height:280px;place-items:center;perspective:1100px;outline:none}
      .velocity-album-rail__stage:focus-visible{outline:2px solid var(--album-accent);outline-offset:-4px;border-radius:16px}
      .velocity-album-rail__sleeve{position:absolute;top:50%;left:50%;width:min(43vw,220px);aspect-ratio:1;overflow:visible;border:0;border-radius:10px;background:#23232a;padding:0;cursor:pointer;opacity:var(--album-opacity);visibility:visible;transform:translate(calc(-50% + var(--album-x)), -50%) rotate(var(--album-angle)) translateZ(var(--album-z));transition:transform .55s cubic-bezier(.2,.78,.2,1),opacity .35s,filter .35s;filter:brightness(calc(1 - var(--album-distance)*.1));z-index:calc(20 - var(--album-distance));box-shadow:0 20px 48px rgba(0,0,0,.35)}
      .velocity-album-rail__sleeve[style*="--album-visible: 0"]{visibility:hidden;pointer-events:none}
      .velocity-album-rail__sleeve img{position:relative;z-index:2;width:100%;height:100%;border-radius:inherit;object-fit:cover;pointer-events:none}
      .velocity-album-rail__sleeve.is-active:hover .velocity-album-rail__record{transform:translateX(52%)}
      .velocity-album-rail__record{position:absolute;top:5%;right:-18%;width:90%;height:90%;border-radius:50%;background:repeating-radial-gradient(circle,var(--album-vinyl) 0 2px,#34343c 2.5px 3px);box-shadow:0 7px 20px #0008;transition:transform .45s cubic-bezier(.2,.8,.2,1);transform:translateX(0);z-index:1}
      .velocity-album-rail__record::before{content:"";position:absolute;inset:4%;border:1px solid #ffffff19;border-radius:50%}.velocity-album-rail__record i{position:absolute;inset:38%;border-radius:50%;background:var(--album-accent);border:3px solid #fff4}
      .velocity-album-rail__record.is-playing{transform:translateX(52%);animation:velocity-album-spin 1.82s linear infinite}
      .velocity-album-rail__play{position:absolute;z-index:40;left:50%;bottom:12px;display:grid;place-items:center;width:38px;height:38px;border:0;border-radius:50%;background:var(--album-accent);color:#181818;cursor:pointer;box-shadow:0 5px 20px #0005;transform:translateX(-50%)}
      .velocity-album-rail__caption{display:flex;min-height:54px;flex-direction:column;align-items:center;justify-content:center;gap:3px;text-align:center}.velocity-album-rail__caption strong{font-size:14px;font-weight:600}.velocity-album-rail__caption span{font-size:12px;opacity:.62}
      .velocity-album-rail__controls{display:flex;align-items:center;gap:14px;margin-top:8px}.velocity-album-rail__controls>button{width:30px;height:30px;border:1px solid currentColor;border-radius:50%;background:transparent;color:inherit;opacity:.7;cursor:pointer}.velocity-album-rail__ticks{display:flex;align-items:center;gap:7px}.velocity-album-rail__ticks button{width:4px;height:10px;border:0;background:currentColor;opacity:.28;cursor:pointer;transition:height .2s,opacity .2s}.velocity-album-rail__ticks button[aria-current]{height:18px;background:var(--album-accent);opacity:1}
      @keyframes velocity-album-spin{to{rotate:360deg}}@media(max-width:600px){.velocity-album-rail{min-height:340px}.velocity-album-rail__stage{height:245px}.velocity-album-rail__sleeve{width:min(56vw,190px)}}@media(prefers-reduced-motion:reduce){.velocity-album-rail__sleeve,.velocity-album-rail__record{transition:none!important;animation:none!important}}
    `}</style>
  </section>
})
