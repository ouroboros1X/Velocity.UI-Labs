import AudioTrimPreview from "@/components/blocks/examples/audio-trim"
import ExhibitPosterPreview from "@/components/blocks/examples/exhibit-poster"
import PathCurveStudioPreview from "@/components/blocks/examples/path-curve-studio"
import TrainBoardingTicketPreview from "@/components/blocks/examples/train-boarding-ticket"
import PaletteLockerPreview from "@/components/blocks/examples/palette-locker"
import TaskRowsPreview from "@/components/blocks/examples/task-rows"
import PricePreview from "@/components/blocks/examples/price"
import FontSpecimenPreview from "@/components/blocks/examples/font-specimen"
import PlaylistOrderPreview from "@/components/blocks/examples/playlist-order"
import TimeZonePlannerPreview from "@/components/blocks/examples/time-zone-planner"
import GradientFiltersPreview from "@/components/blocks/examples/gradient-filters"
import RailDepartureBoardPreview from "@/components/blocks/examples/rail-departure-board"
import SneakerColorStudioPreview from "@/components/blocks/examples/sneaker-color-studio"
import HabitWeekPreview from "@/components/blocks/examples/habit-week"
import BrandPalettePreview from "@/components/blocks/examples/brand-palette"
import RadialPreview from "@/components/blocks/examples/radial"
import CafeLoyaltyStampsPreview from "@/components/blocks/examples/cafe-loyalty-stamps"
import ContactSheetPreview from "@/components/blocks/examples/contact-sheet"
import RecipeYieldPreview from "@/components/blocks/examples/recipe-yield"
import PatternTileMakerPreview from "@/components/blocks/examples/pattern-tile-maker"
import TravelCurrencyDeskPreview from "@/components/blocks/examples/travel-currency-desk"
import MagazineIndexPreview from "@/components/blocks/examples/magazine-index"
import CandlestickPreview from "@/components/blocks/examples/candlestick"
import PixelStampPreview from "@/components/blocks/examples/pixel-stamp"
import { HoverLetters } from "@/components/velocity/hover-letters"
import { useState, useRef, useEffect } from "react"
import { motion, useInView } from "framer-motion"
import { ArrowRight, ArrowUpRight, Check, CalendarDays, Minus, Plus, PanelsTopLeft, ShoppingBag, MessagesSquare, ChartNoAxesCombined, Fingerprint, ChevronRight } from "lucide-react"
import { AnimatedSwitch } from "@/components/spectrumui/animated-switch"
import { TiltCard } from "@/components/spectrumui/tilt-card"
import { TextStates } from "@/components/spectrumui/text-states"
import { AvatarStack } from "@/components/spectrumui/avatar-stack"
import { hrefFor, bySlug } from "./catalog"


const finishes = ["#b8e4c5", "#fba884", "#c8c4fa", "#f9da7b"]
const names = ["Mint", "Apricot", "Iris", "Honey"]
const guests = ["Alex", "Jo", "Mika", "Sam"].map((name, i) => ({
  name,
  src: "/avatars/people/0" + (i + 1) + ".jpg",
}))
export function CollectionHero() {
  const stage = useRef<HTMLDivElement>(null),
    visible = useInView(stage)
  const [index, paint] = useState(0),
    [on, toggle] = useState(true),
    [day, pick] = useState(2),
    [qty, set] = useState(2),
    [saved, save] = useState(false),
    [guest, choose] = useState("")
  return (
    <section className="collection">
      <a
        href="#docs/guide/velocity-mcp"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          padding: "6px 12px",
          borderRadius: 999,
          border: "1px solid var(--line)",
          background: "var(--surface)",
          color: "var(--muted)",
          fontSize: 12,
          fontWeight: 500,
          textDecoration: "none",
          marginBottom: 18,
        }}
      >
        <span style={{ width: 7, height: 7, borderRadius: 999, background: "var(--accent)" }} />
        <span>658+ Components · 268+ Blocks · Velocity MCP Ready</span>
        <ArrowUpRight size={13} />
      </a>
      <h1 aria-label="React components with a human touch.">
        <HoverLetters>React components</HoverLetters>
        <br />
        <HoverLetters>with a </HoverLetters>
        <span className="live-switch">
          <AnimatedSwitch
            size="lg"
            label="Animate pass"
            checked={on}
            onCheckedChange={toggle}
            onIcon={<Check size={14} />}
          />
        </span>
        <HoverLetters> human touch.</HoverLetters>
      </h1>
      <p>
        Interactive components and complete layouts for React. Try the details, inspect the source, and make
        them yours.
      </p>
      <div className="actions">
        <a className="main-action" href="#components">
          Explore components <ArrowRight size={17} />
        </a>
        <a href="#blocks">
          Browse blocks <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="workshop" ref={stage} data-animate={on && visible}>
        <motion.div
          className="finish"
          initial={{ y: 26, rotate: -7 }}
          animate={{ y: 0, rotate: -3 }}
          transition={{ type: "spring", delay: 0.1 }}
        >
          <div>
            <b>Pass color</b>
            <TextStates text={names[index]} />
          </div>
          <div>
            {finishes.map((color, i) => (
              <button
                key={color}
                aria-label={names[i]}
                aria-pressed={index === i}
                onClick={() => paint(i)}
                style={{ backgroundColor: color }}
              >
                {index === i && <Check size={17} />}
              </button>
            ))}
          </div>
          <a href={hrefFor("vx-color-swatch-picker")}>
            Swatch palette <ArrowUpRight size={15} />
          </a>
        </motion.div>
        <motion.div
          className="print"
          initial={{ scale: 0.88, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 17 }}
        >
          <TiltCard glare={false} maxTilt={on ? 12 : 0} scale={on ? 1.02 : 1} className="live-print">
            <div style={{ backgroundColor: finishes[index] }}>
              <div>
                <strong>
                  Form
                  <br />
                  Festival
                </strong>
                <span>
                  F—27
                  <br />
                  DESIGN + SOUND
                </span>
              </div>
              <svg viewBox="0 0 380 170" aria-hidden>
                {Array.from({ length: 34 }, (_, i) => (
                  <ellipse
                    key={i}
                    cx="190"
                    cy="85"
                    rx={160 - i * 2.5}
                    ry={20 + i * 1.2}
                    transform={`rotate(${i * 3.1 - 50} 190 85)`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                  />
                ))}
              </svg>
              <div>
                <b>JUN {day + 14} / 2027</b>
                <i />
                <span>ADMIT {qty}</span>
              </div>
            </div>
          </TiltCard>
        </motion.div>
        <motion.div
          className="booking"
          initial={{ y: 48, rotate: 8 }}
          animate={{ y: 0, rotate: 3 }}
          transition={{ type: "spring", delay: 0.18 }}
        >
          <div>
            <CalendarDays size={19} />
            <b>June 2027</b>
          </div>
          <div className="dates">
            {["M", "T", "W", "T", "F"].map((d, i) => (
              <button
                key={i}
                aria-label={"June " + (14 + i)}
                aria-pressed={day === i}
                onClick={() => {
                  pick(i)
                  save(false)
                }}
              >
                {d}
                <strong>{14 + i}</strong>
              </button>
            ))}
          </div>
          <div className="admit">
            Guests
            <button
              disabled={qty === 1}
              aria-label="Remove guest"
              onClick={() => {
                set(qty - 1)
                save(false)
              }}
            >
              <Minus size={15} />
            </button>
            <TextStates text={String(qty)} />
            <button
              disabled={qty === 6}
              aria-label="Add guest"
              onClick={() => {
                set(qty + 1)
                save(false)
              }}
            >
              <Plus size={15} />
            </button>
          </div>
          <button className="reserve" aria-pressed={saved} onClick={() => save(!saved)}>
            {saved ? "Added to itinerary ✓" : "Add to itinerary"}
          </button>
        </motion.div>
        <div className="attending">
          <AvatarStack size="sm" items={guests} onAvatarClick={(person) => choose(person.name)} />
          <TextStates text={guest ? guest + " is going" : "Studio guests"} />
        </div>
      </div>
    </section>
  )
}
const columns = [
  [
    { slug: "audio-trim", Preview: AudioTrimPreview },
    { slug: "exhibit-poster", Preview: ExhibitPosterPreview },
    { slug: "path-curve-studio", Preview: PathCurveStudioPreview },
    { slug: "train-boarding-ticket", Preview: TrainBoardingTicketPreview },
    { slug: "palette-locker", Preview: PaletteLockerPreview },
    { slug: "task-rows", Preview: TaskRowsPreview },
    { slug: "price", Preview: PricePreview },
    { slug: "font-specimen", Preview: FontSpecimenPreview },
  ],
  [
    { slug: "playlist-order", Preview: PlaylistOrderPreview },
    { slug: "time-zone-planner", Preview: TimeZonePlannerPreview },
    { slug: "gradient-filters", Preview: GradientFiltersPreview },
    { slug: "rail-departure-board", Preview: RailDepartureBoardPreview },
    { slug: "sneaker-color-studio", Preview: SneakerColorStudioPreview },
    { slug: "habit-week", Preview: HabitWeekPreview },
    { slug: "brand-palette", Preview: BrandPalettePreview },
    { slug: "radial", Preview: RadialPreview },
  ],
  [
    { slug: "cafe-loyalty-stamps", Preview: CafeLoyaltyStampsPreview },
    { slug: "contact-sheet", Preview: ContactSheetPreview },
    { slug: "recipe-yield", Preview: RecipeYieldPreview },
    { slug: "pattern-tile-maker", Preview: PatternTileMakerPreview },
    { slug: "travel-currency-desk", Preview: TravelCurrencyDeskPreview },
    { slug: "magazine-index", Preview: MagazineIndexPreview },
    { slug: "candlestick", Preview: CandlestickPreview },
    { slug: "pixel-stamp", Preview: PixelStampPreview },
  ],
]

export function BlockShelf() {
  const host = useRef<HTMLElement>(null)
  const visible = useInView(host, { margin: "150px" })
  const visited = useInView(host, { once: true, margin: "350px" })

  useEffect(() => {
    const reel = host.current?.querySelector<HTMLElement>(".layout-reel")
    if (!visited || !reel) return
    // One complete repeat must cover the viewport even on tall displays.
    const groups = Array.from(reel.querySelectorAll<HTMLElement>(".layout-group:first-child"))
    const observer = new ResizeObserver(() => {
      const shortest = Math.min(...groups.map(group => group.offsetHeight))
      reel.style.setProperty("--loop-height", shortest + "px")
    })
    groups.forEach(group => observer.observe(group))
    return () => observer.disconnect()
  }, [visited])

  return (
    <section className="layout-gallery" ref={host} aria-labelledby="layouts-heading">
      <div className="show-heading">
        <h2 id="layouts-heading">Selected layouts</h2>
        <a href="#blocks">View all <ArrowRight size={16} /></a>
      </div>
      <div className="layout-reel" data-running={visible}>
        {visited && columns.map((column, i) => (
          <div className="layout-lane" key={i}>
            <div className="layout-track">
              {[0,1].map(copy => (
                <div className="layout-group" key={copy}>
                  {column.map(({slug, Preview}) => (
                    <div className="layout-sample" key={slug}>
                      <div inert className="layout-content"><Preview /></div>
                      <a href={hrefFor(slug)} tabIndex={copy ? -1 : 0} aria-hidden={!!copy}>
                        {bySlug.get(slug)?.name.replace(/ Block$/, "")}<ArrowUpRight size={15} />
                      </a>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
