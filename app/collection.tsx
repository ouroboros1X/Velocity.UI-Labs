import { HoverLetters } from "@/components/velocity/hover-letters"
import { useState, useRef } from "react"
import { motion, useInView } from "framer-motion"
import { ArrowRight, ArrowUpRight, Check, CalendarDays, Minus, Plus, PanelsTopLeft, ShoppingBag, MessagesSquare, ChartNoAxesCombined, Fingerprint, ChevronRight } from "lucide-react"
import { AnimatedSwitch } from "@/components/spectrumui/animated-switch"
import { TiltCard } from "@/components/spectrumui/tilt-card"
import { TextStates } from "@/components/spectrumui/text-states"
import { AvatarStack } from "@/components/spectrumui/avatar-stack"
import { hrefFor, bySlug } from "./catalog"
import { Viewport } from "./viewport"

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
const picks = [
  { slug: "vx-dashboard", icon: ChartNoAxesCombined },
  { slug: "kanban-sprint-board", icon: PanelsTopLeft },
  { slug: "bento-feature-showcase-block", icon: MessagesSquare },
  { slug: "billing-plan-switcher-block", icon: Fingerprint },
  { slug: "checkout-payment-block", icon: ShoppingBag },
].map(({ slug, icon }) => ({ item: bySlug.get(slug)!, icon }))

export function BlockShelf() {
  const host = useRef<HTMLElement>(null)
  const visible = useInView(host, { once: true, margin: "300px" })
  const [index, select] = useState(0)
  const { item } = picks[index]
  return (
    <section className="layout-gallery" ref={host} aria-labelledby="layouts-heading">
      <div className="show-heading">
        <h2 id="layouts-heading">Featured blocks</h2>
        <a href="#blocks">View all <ArrowRight size={16} /></a>
      </div>
      <div className="layout-browser">
        <div className="layout-options" role="group" aria-label="Choose a block preview">
          {picks.map(({ item: block, icon: Icon }, i) => (
            <button key={block.slug} aria-pressed={index === i} onClick={() => select(i)}>
              <Icon size={18} />
              <span>{block.category}<small>{block.name.replace(/ Block$/, "")}</small></span>
              <ChevronRight size={16} />
            </button>
          ))}
        </div>
        <div className="layout-preview">
          <div className="layout-stage">
            {visible && <Viewport item={item} key={item.slug} />}
          </div>
          <a href={hrefFor(item.slug)}>{item.name.replace(/ Block$/, "")}<ArrowUpRight size={16} /></a>
        </div>
      </div>
    </section>
  )
}
