"use client"

import * as React from "react"

export interface CursorTextPerson {
  name: string
  color: string
  ink?: string
  anchor?: [number, number]
  from?: number
}

export interface CursorTextProps extends React.HTMLAttributes<HTMLDivElement> {
  text?: string
  people?: readonly CursorTextPerson[]
  messages?: readonly string[]
  cursorScale?: number
  stagger?: number
  drift?: number
  follow?: number
  showNames?: boolean
  alwaysVisible?: boolean
  commentDuration?: number
  grabAfter?: number
  frameDuration?: number
  frameColor?: string
  as?: "span" | "div" | "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6"
  fontSize?: number | string
  fontWeight?: number | string
  letterSpacing?: string
  lineHeight?: number | string
  color?: string
}

const DEFAULT_CURSOR_PEOPLE: CursorTextPerson[] = [
  { name: "Maya", color: "#f2545b", anchor: [.28, .62], from: -90 },
  { name: "Jordan", color: "#367bf5", anchor: [.71, .58], from: 90 },
  { name: "Alex", color: "#d18b18", anchor: [.43, .28], from: -55 },
  { name: "Sam", color: "#25856a", anchor: [.82, .32], from: 80 },
]

/** Show named collaborator pointers, comments, and a brief selection frame around text. */
export function CollaboratorCursorText({
  text = "Humans",
  people = DEFAULT_CURSOR_PEOPLE,
  messages = ["Nice work", "Ship it", "This is lovely"],
  cursorScale = 1,
  stagger = .1,
  drift = 1,
  follow = 1,
  showNames = true,
  alwaysVisible = false,
  commentDuration = 1.8,
  grabAfter = 4,
  frameDuration = 1.3,
  frameColor = "#f97316",
  as = "span",
  fontSize = "clamp(2.125rem,5vw,3.375rem)",
  fontWeight = 600,
  letterSpacing = "-.04em",
  lineHeight = 1.06,
  color = "inherit",
  className,
  style,
  onClick,
  onKeyDown,
  onPointerEnter,
  onPointerLeave,
  onPointerMove,
  ...props
}: CursorTextProps) {
  const root = React.useRef<HTMLDivElement>(null)
  const [active, setActive] = React.useState(alwaysVisible)
  const [comment, setComment] = React.useState<{ person: number; text: string } | null>(null)
  const [framed, setFramed] = React.useState(false)
  const [messageIndex, setMessageIndex] = React.useState(0)
  const clicks = React.useRef<number[]>([])
  const commentTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const frameTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  const collaboration = people.length ? people : DEFAULT_CURSOR_PEOPLE
  const Tag: React.ElementType = as

  React.useEffect(() => () => {
    if (commentTimer.current) clearTimeout(commentTimer.current)
    if (frameTimer.current) clearTimeout(frameTimer.current)
  }, [])

  const activate = (event?: React.SyntheticEvent, forcedPerson?: number) => {
    if (event?.defaultPrevented) return
    setActive(true)
    if (!messages.length) return
    const nextMessage = messages[messageIndex % messages.length]
    const person = forcedPerson ?? (messageIndex % collaboration.length)
    setMessageIndex(index => index + 1)
    setComment({ person, text: nextMessage })
    if (commentTimer.current) clearTimeout(commentTimer.current)
    commentTimer.current = setTimeout(() => setComment(null), Math.max(.2, commentDuration) * 1000)
    const now = performance.now()
    clicks.current = [...clicks.current.filter(time => now - time < 450), now]
    if (grabAfter > 0 && clicks.current.length >= grabAfter) {
      setFramed(true)
      if (frameTimer.current) clearTimeout(frameTimer.current)
      frameTimer.current = setTimeout(() => setFramed(false), Math.max(.2, frameDuration) * 1000)
      clicks.current = []
    }
  }
  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => { onClick?.(event); activate(event) }
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event)
    if (!event.defaultPrevented && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); activate(event) }
  }
  const move = (event: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(event)
    if (!root.current || event.pointerType === "touch") return
    const rect = root.current.getBoundingClientRect()
    root.current.style.setProperty("--cursor-offset-x", `${(event.clientX - rect.left - rect.width / 2) * Math.max(0, Math.min(2, follow))}px`)
    root.current.style.setProperty("--cursor-offset-y", `${(event.clientY - rect.top - rect.height / 2) * Math.max(0, Math.min(2, follow))}px`)
  }
  const blur = () => { if (!alwaysVisible) setActive(false) }

  return <div ref={root} role="group" aria-label={`Collaborator cursors on ${text}`} className={["velocity-cursor-text", active ? "is-active" : "", framed ? "is-framed" : "", className].filter(Boolean).join(" ")} onClick={handleClick} onKeyDown={handleKeyDown} onPointerMove={move} onPointerEnter={event => { onPointerEnter?.(event); if (!event.defaultPrevented) setActive(true) }} onPointerLeave={event => { onPointerLeave?.(event); if (!alwaysVisible) setActive(false) }} onFocus={() => setActive(true)} onBlur={blur} style={{ "--cursor-scale": Math.max(.5, Math.min(2, cursorScale)), "--cursor-drift": `${Math.max(0, drift)}s`, "--cursor-follow": Math.max(0, Math.min(2, follow)), "--cursor-frame-color": frameColor, ...style } as React.CSSProperties} {...props}>
    <Tag className="velocity-cursor-text__word" tabIndex={0} style={{ fontSize, fontWeight, letterSpacing, lineHeight, color }}>{text}</Tag>
    <span className="velocity-cursor-text__overlay" aria-hidden="true">
      {collaboration.map((person, index) => {
        const anchor = person.anchor ?? [.2 + (index % 4) * .2, .35 + Math.floor(index / 4) * .25]
        return <span key={`${person.name}-${index}`} className="velocity-cursor-text__pointer" style={{ left: `${Math.max(0, Math.min(1, anchor[0])) * 100}%`, top: `${Math.max(0, Math.min(1, anchor[1])) * 100}%`, "--cursor-color": person.color, "--cursor-ink": person.ink ?? "#fff", "--cursor-delay": `${index * Math.max(0, stagger)}s`, "--cursor-from": `${person.from ?? (index % 2 ? 55 : -55)}px`, "--cursor-index": index } as React.CSSProperties}>
          <svg className="velocity-cursor-text__arrow" viewBox="0 0 16 20" aria-hidden="true"><path d="M1 1 14 12 8.5 13.2 6 19Z" fill="var(--cursor-color)" stroke="white" strokeWidth="1.2" /></svg>
          {showNames && <span className="velocity-cursor-text__name">{person.name}</span>}
          {comment?.person === index && <span className="velocity-cursor-text__comment" style={{ background: person.color }}>{comment.text}</span>}
        </span>
      })}
      {framed && <span className="velocity-cursor-text__selection"><i /><i /><i /><i /><b>Selected</b></span>}
    </span>
    <span className="velocity-cursor-text__sr" aria-live="polite">{comment ? `${collaboration[comment.person]?.name ?? "Collaborator"}: ${comment.text}` : ""}</span>
    <style>{`.velocity-cursor-text{position:relative;display:inline-block;max-width:100%;isolation:isolate}.velocity-cursor-text__word{position:relative;z-index:0;display:inline-block;outline-offset:6px;cursor:text}.velocity-cursor-text__word:focus-visible{outline:2px solid currentColor;border-radius:2px}.velocity-cursor-text__overlay{position:absolute;inset:-24px -32px;z-index:1;pointer-events:none;overflow:visible}.velocity-cursor-text__pointer{position:absolute;display:flex;align-items:flex-start;gap:3px;opacity:0;transform:translate3d(var(--cursor-from),0,0) scale(.75);transition:opacity .25s,transform .55s cubic-bezier(.18,.8,.24,1);transition-delay:var(--cursor-delay)}.velocity-cursor-text.is-active .velocity-cursor-text__pointer{opacity:1;transform:translate3d(var(--cursor-offset-x,0px),var(--cursor-offset-y,0px),0) scale(var(--cursor-scale));transition-delay:var(--cursor-delay)}.velocity-cursor-text__arrow{width:16px;height:20px;flex:none;filter:drop-shadow(0 1px 2px rgba(0,0,0,.2))}.velocity-cursor-text__name,.velocity-cursor-text__comment{position:absolute;left:12px;top:14px;padding:3px 6px;border-radius:4px;background:var(--cursor-color);color:var(--cursor-ink);font:500 10px/1.2 ui-sans-serif,system-ui,sans-serif;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,.16)}.velocity-cursor-text__comment{top:30px;max-width:120px;overflow:hidden;text-overflow:ellipsis}.velocity-cursor-text__selection{position:absolute;inset:-7px;border:1px solid var(--cursor-frame-color);border-radius:4px}.velocity-cursor-text__selection i{position:absolute;width:6px;height:6px;border:1px solid var(--cursor-frame-color);background:Canvas;border-radius:1px}.velocity-cursor-text__selection i:nth-child(1){left:-3px;top:-3px}.velocity-cursor-text__selection i:nth-child(2){right:-3px;top:-3px}.velocity-cursor-text__selection i:nth-child(3){left:-3px;bottom:-3px}.velocity-cursor-text__selection i:nth-child(4){right:-3px;bottom:-3px}.velocity-cursor-text__selection b{position:absolute;right:0;bottom:-17px;color:var(--cursor-frame-color);font:500 9px/1 ui-sans-serif,system-ui,sans-serif}.velocity-cursor-text__sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}@media(prefers-reduced-motion:reduce){.velocity-cursor-text__pointer{transition:none!important;transform:none!important}.velocity-cursor-text.is-active .velocity-cursor-text__pointer{transform:none!important}}`}</style>
  </div>
}
export { CollaboratorCursorText as CursorText }
