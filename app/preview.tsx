"use client"

import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react"
import {
  ArrowUpRight,
  Calendar,
  CreditCard,
  Heart,
  Search,
  Smile,
  Sparkles,
  User,
  Check,
  Image as Photo,
  Command,
} from "lucide-react"
import { TooltipProvider } from "@/components/shadcn/tooltip"
import { Aurora, Lights } from "@/components/velocity/aurora"
import { Pass, Ticket } from "@/components/velocity/pass"
import { extensions } from "./extensions"
import { previews } from "./previews"
import { shadcnPreviews } from "./shadcn"
import { initialProps, type Entry } from "./catalog"

import { Viewport } from "./viewport"
const Block = lazy(() => import("./block"))
const demos: typeof previews = { ...previews, aurora: Aurora, "studio-pass": Pass }

class PreviewBoundary extends Component<{ children: ReactNode; mini?: boolean }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? (
      this.props.mini ? (
        <Photo />
      ) : (
        <p>Preview unavailable. Use the reset button to retry.</p>
      )
    ) : (
      this.props.children
    )
  }
}

function Example({
  item,
  choice = 0,
  title,
  initial,
}: {
  item: Entry
  choice?: number
  title?: string
  initial?: string
}) {
  if (item.extension) {
    const View = extensions[item.slug]
    return <View title={title} {...initialProps(item, initial)} />
  }
  if (item.variants) return <Block slug={item.slug} variant={item.variants[choice]} />
  const Demo = demos[item.slug] ?? (item.key ? shadcnPreviews[item.key] : undefined)
  return (
    <TooltipProvider>
      <Demo />
    </TooltipProvider>
  )
}

function Reference({ item }: { item: Entry }) {
  const [failed, set] = useState(false)
  return failed ? (
    <Photo aria-label="Image unavailable" />
  ) : (
    <img
      src={item.thumbnail}
      loading="lazy"
      referrerPolicy="no-referrer"
      alt={item.name + " example"}
      onError={() => set(true)}
    />
  )
}

export function Preview({
  item,
  choice,
  title,
  initial,
}: {
  item: Entry
  choice: number
  title?: string
  initial?: string
}) {
  if (item.thumbnail && !demos[item.slug])
    return (
      <a href={item.url} rel="noreferrer" target="_blank" className="v-ref">
        <Reference item={item} />
        <span>
          Open live example <ArrowUpRight size={15} />
        </span>
      </a>
    )
  return (
    <PreviewBoundary>
      <Suspense fallback={<span className="v-loading" />}>
        <Example item={item} choice={choice} title={title} initial={initial} />
      </Suspense>
    </PreviewBoundary>
  )
}

function Mini({ item }: { item: Entry }) {
  const box = useRef<HTMLDivElement>(null)
  const [visible, set] = useState(false)
  useEffect(() => {
    const el = box.current!
    const observer = new IntersectionObserver(([entry]) => set(entry.isIntersecting), { rootMargin: "140px" })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return (
    <div ref={box} className="v-mini" inert>
      {visible && (
        <Viewport item={item}>
          <PreviewBoundary mini>
            <Suspense fallback={<span className="v-loading" />}>
              <Example item={item} />
            </Suspense>
          </PreviewBoundary>
        </Viewport>
      )}
    </div>
  )
}

function Area() {
  const d =
    "M0 112 10 104 20 107 28 103 34 91 41 95 49 86 56 95 70 83 78 85 90 70 100 72 109 66 118 87 126 82 133 92 146 77 155 81 166 67 174 70 182 49 190 60 202 51 211 58 222 35 229 47 243 28 252 32 265 12 276 21 290 14 302 3"
  return (
    <div className="v-chart">
      <b>+112%</b>
      <small>This month</small>
      <svg viewBox="0 0 302 142" preserveAspectRatio="none">
        <defs>
          <linearGradient id="area-cover" x1="0" x2="0" y1="0" y2="1">
            <stop stopColor="#44da9c" stopOpacity=".42" />
            <stop offset="1" stopColor="#28c48d" stopOpacity=".01" />
          </linearGradient>
        </defs>
        <path d={d + "V150H0Z"} fill="url(#area-cover)" />
        <path d={d} fill="none" stroke="#57e9a9" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    </div>
  )
}

// Keep the index lightweight. Complex and full-screen examples get static covers.
export function Cover({ item }: { item: Entry }) {
  if (item.thumbnail && !demos[item.slug]) return <Reference item={item} />
  switch (item.slug) {
    case "aurora":
      return <Lights />
    case "studio-pass":
      return (
        <div className="v-tilt">
          <Ticket />
        </div>
      )
    case "metal-button":
      return (
        <div className="v-chrome">
          <span>
            <Sparkles />
            Upgrade to Pro
          </span>
        </div>
      )
    case "avatar-stack":
      return (
        <div className="v-faces">
          {["01", "02", "03", "05"].map((i) => (
            <img key={i} src={"/avatars/people/" + i + ".jpg"} alt="" />
          ))}
          <span>+3</span>
        </div>
      )
    case "shadcn-command":
      return (
        <div className="v-palette">
          <div>
            <Search />
            Type a command…<kbd>esc</kbd>
          </div>
          <span>
            <Calendar />
            Calendar<kbd>⌘ C</kbd>
          </span>
          <span>
            <Smile />
            Search Emoji<kbd>⌘ E</kbd>
          </span>
          <span>
            <User />
            Profile<kbd>⌘ P</kbd>
          </span>
        </div>
      )
    case "animatedchart":
      return <Area />
    case "like-button":
      return (
        <div className="v-like">
          <Heart fill="#ff4864" stroke="#ff4864" /> 1,248
        </div>
      )
    case "animated-switch":
      return (
        <div className="v-switch">
          <i>
            <Check />
          </i>
        </div>
      )
    case "beam-search":
      return (
        <div className="v-search-demo">
          <Search />
          Search…
          <kbd>
            <Command />K
          </kbd>
        </div>
      )
    case "badge":
      return (
        <div className="v-lanyard">
          <CreditCard /> Event pass
        </div>
      )
    case "infinite-scroll":
      return (
        <div className="v-palette">
          {["Essence Mascara", "Eyeshadow Palette", "Powder Canister", "Red Lipstick"].map((x, i) => (
            <span key={x}>
              {i + 1}. {x}
            </span>
          ))}
        </div>
      )
    default:
      return <Mini item={item} />
  }
}
