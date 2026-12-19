import { useRef, useState, useEffect, type CSSProperties, type ReactNode } from "react"
import { motion, MotionConfig, useInView, useReducedMotion } from "framer-motion"
import { Github, Linkedin, ArrowRight, ArrowUpRight, RotateCcw, Pause, Play, Check, ArrowUp, AudioLines } from "lucide-react"
import { AnimatedSwitch } from "@/components/spectrumui/animated-switch"
import { AvatarStack } from "@/components/spectrumui/avatar-stack"
import { TiltCard } from "@/components/spectrumui/tilt-card"
import { StarRating } from "@/components/spectrumui/star-rating"
import { TextStates } from "@/components/spectrumui/text-states"
import dynamic from "next/dynamic"
import { QuantityStepper } from "@/components/spectrumui/quantity-stepper"
import { Button } from "@/components/shadcn/button"
import { Card } from "@/components/shadcn/card"
import { CodePanel } from "./code-panel"
import { HoverLetters } from "@/components/velocity/hover-letters"
import { Logo } from "./brand"
import { catalog, hrefFor, familyFor, type Family } from "./catalog"
import { RecordPlayer } from "./record"
import { BlockShelf } from "./collection"
import { Assembly } from "./assembly"

const NotificationBell = dynamic(
  () => import("@/components/spectrumui/notification-bell").then((m) => m.NotificationBell),
  { ssr: false },
)
const MorphButton = dynamic(() => import("@/components/spectrumui/morph-button").then((m) => m.MorphButton), {
  ssr: false,
})
const BeamSearch = dynamic(() => import("@/components/spectrumui/beam-search").then((m) => m.BeamSearch), {
  ssr: false,
})
const people = ["Alex", "Jo", "Ari", "Sam", "Lena"].map((name, i) => ({
  name,
  src: "/avatars/people/0" + (i + 1) + ".jpg",
}))
function Explore() {
  return (
    <a className="main-action" href="#components">
      Explore components <ArrowRight size={17} />
    </a>
  )
}
type Save = (family: Family) => ReactNode
function Wall({ save, search }: { save: Save; search: (q: string) => void }) {
  const [guest, choose] = useState("Alex")
  const [unread, set] = useState(3)
  const [copies, adjust] = useState(2)
  const [word, update] = useState(0)
  const [rating, rate] = useState(4)
  function exhibit(slug: string, content: ReactNode) {
    const family = familyFor(slug)!
    return (
      <article className={"exhibit ex-" + slug}>
        <div>{content}</div>
        <footer>
          <a href={hrefFor(slug)}>
            {family.name}
            <ArrowUpRight size={15} />
          </a>
          {save(family)}
        </footer>
      </article>
    )
  }
  return (
    <section className="wall edition">
      <div className="section-top">
        <h2>Crafted for the details.</h2>
        <a href="#components">
          All components <ArrowRight size={16} />
        </a>
      </div>
      <div className="mosaic">
        {exhibit(
          "tilt-card",
          <TiltCard glare={false} className="pass" maxTilt={22}>
            <div>
              <b>Backstage</b>
              <AudioLines size={34} />
              <small>
                ARTIST ACCESS
                <br />
                NO. 0048
              </small>
              <i />
            </div>
          </TiltCard>,
        )}
        {exhibit(
          "notification-bell",
          <div className="notice">
            <NotificationBell count={unread} size="lg" onClick={() => set(unread ? 0 : 3)} />
            <TextStates text={unread ? "3 new releases" : "All caught up"} />
          </div>,
        )}
        {exhibit(
          "text-states",
          <button onClick={() => update((word + 1) % 3)}>
            <TextStates text={["Rhythm.", "Tempo.", "Groove."][word]} duration={210} translateY={14} />
            <RotateCcw size={20} />
          </button>,
        )}
        {exhibit(
          "avatar-stack",
          <div className="guests">
            <AvatarStack items={people} max={4} onAvatarClick={(p) => choose(p.name)} />
            <TextStates text={guest + " · Studio team"} />
          </div>,
        )}
        {exhibit(
          "quantity-stepper",
          <div className="purchase">
            <span>Vinyl LP · $24</span>
            <QuantityStepper min={1} max={9} value={copies} onValueChange={adjust} />
            <b>${copies * 24}</b>
          </div>,
        )}
        {exhibit(
          "beam-search",
          <BeamSearch
            theme="dark"
            colorVariant="mono"
            placeholder="Search components…"
            onSubmit={(q) => search(q.trim())}
            trailing={<span aria-hidden>↵</span>}
          />,
        )}
        {exhibit(
          "star-rating",
          <div className="rating">
            <StarRating size="lg" value={rating} onValueChange={rate} />
            <TextStates
              text={["Rate this mix", "Not for me", "Needs work", "Good", "On repeat", "A classic"][rating]}
            />
          </div>,
        )}
      </div>
    </section>
  )
}
function Movement() {
  const [run, replay] = useState(0)
  const [paused, pause] = useState(false)
  const [active, select] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref, { amount: 0.3 })
  const reduced = useReducedMotion()
  return (
    <section className="edition motion-room">
      <div className="section-top">
        <h2>Designed to move.</h2>
        <div className="motion-actions">
          <button onClick={() => pause(!paused)}>
            {paused ? <Play size={16} /> : <Pause size={16} />}
            {paused ? "Resume" : "Pause"}
          </button>
          <button
            onClick={() => {
              pause(false)
              replay(run + 1)
            }}
          >
            <RotateCcw size={16} />
            Replay
          </button>
        </div>
      </div>
      <div className="motion-strip" ref={ref}>
        {["Elastic", "Shift", "Pulse"].map((name, i) => (
          <motion.button
            layout
            key={i}
            aria-pressed={active === i}
            onClick={() => {
              select(i)
              replay(run + 1)
            }}
            transition={{ type: "spring", damping: 30, stiffness: 250 }}
          >
            <motion.span layout="position">{name}</motion.span>
            {active === i && (
              <motion.div
                layoutId="kinetic"
                className="kinetic"
                data-style={i}
                data-moving={seen && !paused && !reduced}
              >
                {Array.from({ length: 18 }, (_, n) => (
                  <i
                    key={run + "-" + n}
                    style={{ animationDelay: n * 0.067 + "s", "--initial": 0.4 + n / 32 } as CSSProperties}
                  />
                ))}
              </motion.div>
            )}
          </motion.button>
        ))}
      </div>
      <div className="music-demo">
        <div>
          <h3>Try the player.</h3>
          <p>Play an original loop. Change the track, tilt the sleeve, or save a favorite.</p>
          <a href={hrefFor("vx-audio-player")}>Audio player ↗</a>
        </div>
        <RecordPlayer />
      </div>
      <div className="motion-caption">
        <a href={hrefFor("morph-button")}>
          Morph button <ArrowUpRight size={16} />
        </a>
        <MorphButton
          successLabel="Link copied"
          loadingLabel="Copying"
          onAction={async () => {
            await navigator.clipboard.writeText(location.origin + location.pathname + hrefFor("morph-button"))
          }}
        >
          Copy component link
        </MorphButton>
      </div>
    </section>
  )
}
function Choices({
  items,
  index,
  change,
  label,
}: {
  items: string[]
  index: number
  change: (n: number) => void
  label: string
}) {
  return (
    <div className="choices" role="group" aria-label={label}>
      <span>{label}</span>
      <div>
        {items.map((name, i) => (
          <button key={name} aria-pressed={index === i} onClick={() => change(i)}>
            {name}
          </button>
        ))}
      </div>
    </div>
  )
}
const inks = ["#2758ce", "#067653", "#bf3242", "#49494c"]
function Studio() {
  const [mode, set] = useState(0),
    [accent, paint] = useState(1),
    [radius, round] = useState(1),
    [density, space] = useState(1),
    [surface, fill] = useState(0)
  const [active, toggle] = useState(true),
    [host, invite] = useState("Alex"),
    [joined, join] = useState(false)
  return (
    <section className="edition">
      <h2>Make every detail yours.</h2>
      <div className="studio">
        <div className="inspector">
          <Choices items={["Light", "Dark"]} index={mode} change={set} label="Theme" />
          <div className="swatches">
            Accent
            <div>
              {inks.map((ink, i) => (
                <button
                  key={ink}
                  aria-pressed={i === accent}
                  aria-label={["Cobalt", "Emerald", "Crimson", "Graphite"][i]}
                  style={{ background: ink }}
                  onClick={() => paint(i)}
                >
                  {accent === i && <Check size={16} />}
                </button>
              ))}
            </div>
          </div>
          <Choices items={["Sharp", "Soft", "Round"]} index={radius} change={round} label="Radius" />
          <Choices items={["Compact", "Roomy"]} index={density} change={space} label="Density" />
          <Choices items={["Paper", "Tinted"]} index={surface} change={fill} label="Surface" />
        </div>
        <div
          className="lab"
          data-night={!!mode}
          data-tint={!!surface}
          style={
            {
              "--sample": inks[accent],
              "--curve": [0, 12, 28][radius] + "px",
              "--pad": density ? "18px" : "10px",
            } as CSSProperties
          }
        >
          <Card className="invite">
            <AvatarStack
              onAvatarClick={(person) => invite(person.name)}
              items={people.slice(0, 5)}
              max={3}
              size="sm"
            />
            <h3>{joined ? "You’re on the team" : "Join Design Studio"}</h3>
            <p>
              {joined
                ? "You share 4 projects with " + host + "."
                : host + " invited you to collaborate on 4 projects."}
            </p>
            <div className="updates">
              Weekly updates{" "}
              <AnimatedSwitch label="Weekly updates" checked={active} onCheckedChange={toggle} />
            </div>
            <Button onClick={() => join(!joined)}>{joined ? "Leave team" : "Accept invitation"}</Button>
          </Card>
        </div>
      </div>
    </section>
  )
}
function Workflow() {
  const [size, set] = useState(1),
    [enabled, toggle] = useState(true),
    [tab, open] = useState(0)
  const [source, load] = useState(""),
    [failed, fail] = useState(false)
  useEffect(() => {
    if (tab !== 1 || source) return
    const ctrl = new AbortController()
    fetch("/r/animated-switch.json", { signal: ctrl.signal })
      .then((r) => r.json())
      .then((data) => load(data.files[0].content))
      .catch(() => {
        if (!ctrl.signal.aborted) fail(true)
      })
    return () => ctrl.abort()
  }, [tab, source])
  const sizes = ["sm", "md", "lg"] as const
  const code = `import { AnimatedSwitch } from "@/components/spectrumui/animated-switch"

export function Alerts() {
  return (
    <AnimatedSwitch
      label="Project alerts"
      size="${sizes[size]}"
      defaultChecked={${enabled}}
    />
  )
}`
  return (
    <section className="edition developer">
      <h2>
        Designed beautifully.
        <br />
        Engineered properly.
      </h2>
      <div className="work-sample">
        <div>
          <Choices
            items={["Small", "Medium", "Large"]}
            index={size}
            change={(n) => {
              set(n)
              open(0)
            }}
            label="Size"
          />
          <div className="test-switch">
            Project alerts{" "}
            <AnimatedSwitch
              size={sizes[size]}
              label="Project alerts"
              checked={enabled}
              onCheckedChange={(x) => {
                toggle(x)
                open(0)
              }}
            />
          </div>
          <a href={hrefFor("animated-switch")}>
            Explore Switch <ArrowUpRight size={16} />
          </a>
        </div>
        <div>
          <Choices items={["Usage", "Source", "Install"]} index={tab} change={open} label="Code" />
          {tab === 2 ? (
            <div className="instructions">
              <p>
                In a React project with TypeScript, Tailwind CSS and the @/ alias, install the dependencies.
              </p>
              <code>npm install framer-motion clsx tailwind-merge</code>
              <p>
                Save the Source tab as <code>components/spectrumui/animated-switch.tsx</code>. Add this helper
                to <code>lib/utils.ts</code> if missing.
              </p>
              <CodePanel
                code={
                  'import { clsx, type ClassValue } from "clsx"\nimport { twMerge } from "tailwind-merge"\n\nexport function cn(...inputs: ClassValue[]) {\n  return twMerge(clsx(inputs))\n}'
                }
              />
            </div>
          ) : (
            <CodePanel key={tab} code={tab ? source : code} failed={failed} />
          )}
        </div>
      </div>
    </section>
  )
}
function Finale() {
  return (
    <>
      <section className="finale edition">
        <div className="echo-mark" aria-hidden>
          {Array.from({ length: 9 }, (_, i) => (
            <motion.i
              key={i}
              initial={{ x: 0 }}
              whileInView={{ x: i * 13 }}
              transition={{ duration: 0.9, delay: i * 0.04 }}
              style={{ opacity: 1 - i * 0.105 }}
            />
          ))}
        </div>
        <h2>
          Good interfaces
          <br />
          aren’t accidental.
        </h2>
        <p>Build your next one with Velocity UI.</p>
        <Explore />
      </section>
      <footer className="imprint edition" style={{ borderTop: 0, paddingTop: 48 }}>
        <div className="footer-main">
          <div className="footer-brand">
            <Logo onHome={() => window.scrollTo(0, 0)} />
            <p>Beautiful interfaces. Built for velocity.</p>
          </div>
          <nav aria-labelledby="footer-library">
            <h2 id="footer-library">Library</h2>
            <a href="#components">Components</a>
            <a href="#blocks">Blocks</a>
            <a href="#saved">Saved</a>
          </nav>
          <nav aria-labelledby="footer-explore">
            <h2 id="footer-explore">Explore</h2>
            <a href="#components/buttons">Buttons</a>
            <a href="#components/cards">Cards</a>
            <a href="#components/navigation">Navigation</a>
            <a href="#components/effects">Animations</a>
            <a href="#components/backgrounds">Backgrounds</a>
            <a href="#components/messaging">AI Components</a>
          </nav>
          <nav aria-labelledby="footer-color">
            <h2 id="footer-color">Velocity-1</h2>
            <a href="#components/velocity-1/generate">Palette Generator</a>
            <a href="#components/velocity-1/explore">Explore Palettes</a>
            <a href="#components/velocity-1/gradients">Gradient Studio</a>
            <a href="#components/velocity-1/color-picker">Color Picker</a>
            <a href="#components/velocity-1/contrast">Contrast Checker</a>
            <a href="#components/velocity-1/design-system">Design Tokens</a>
          </nav>
        </div>
        <div className="footer-info">
          <div className="footer-credit">
            <span>© 2026 Velocity UI.</span>
            <span>Designed and developed by Vinayak Dhemare.</span>
          </div>
          <div className="footer-actions">
            <a href="https://github.com/ouroboros1X" target="_blank" rel="noopener noreferrer" aria-label="Vinayak Dhemare on GitHub"><Github size={18} /></a>
            <a href="https://www.linkedin.com/in/vinayakdhemare/" target="_blank" rel="noopener noreferrer" aria-label="Vinayak Dhemare on LinkedIn"><Linkedin size={18} /></a>
            <button onClick={() => window.scrollTo({top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"})}>Back to top <ArrowUp size={16} /></button>
          </div>
        </div>
        <hr className="footer-divider" />
        <div className="bigtype" aria-hidden>
          Velocity
        </div>
      </footer>
    </>
  )
}
function EcosystemPulse() {
  const [copiedMcp, setCopiedMcp] = useState(false)
  const ecosystems = ["HeroUI", "shadcn/ui", "Aceternity UI", "Magic UI", "React Bits", "21st.dev", "Material UI", "Ant Design", "Mantine", "Tailwind Plus"]
  const copyMcp = () => {
    navigator.clipboard?.writeText("npx -y @velocity-ui-labs/mcp")
    setCopiedMcp(true)
    setTimeout(() => setCopiedMcp(false), 1600)
  }
  return (
    <section className="velocity-ultra-strip edition" aria-label="Ecosystem and MCP">
      <div style={{ display: "grid", gap: 12 }}>
        <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--accent)" }}>
          Canonical Registry &amp; Velocity MCP
        </span>
        <h2 style={{ margin: 0, fontSize: "clamp(1.4rem, 2.4vw, 2rem)", lineHeight: 1.15 }}>
          Ten ecosystems, one verified library.
        </h2>
        <p style={{ margin: 0, color: "var(--muted)", fontSize: 14, lineHeight: 1.6 }}>
          Original React + TypeScript implementations across {ecosystems.length} design ecosystems, synced live to the Velocity MCP server with 5 discovery tools.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 4 }}>
          {ecosystems.map((name) => (
            <span
              key={name}
              style={{
                padding: "4px 10px",
                borderRadius: 999,
                border: "1px solid var(--line)",
                fontSize: 12,
                color: "var(--ink)",
                background: "var(--paper)",
              }}
            >
              {name}
            </span>
          ))}
        </div>
      </div>
      <div style={{ display: "grid", gap: 12, padding: 18, borderRadius: 16, border: "1px solid var(--line)", background: "var(--paper)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--muted)" }}>
          <span>MCP Server Command</span>
          <a href="#docs/guide/velocity-mcp" style={{ color: "var(--accent)", textDecoration: "none", fontWeight: 600 }}>
            MCP Docs →
          </a>
        </div>
        <button
          type="button"
          onClick={copyMcp}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 10,
            padding: "10px 12px",
            borderRadius: 12,
            border: "1px solid var(--line)",
            background: "var(--surface)",
            color: "var(--ink)",
            fontFamily: "monospace",
            fontSize: 12,
            cursor: "pointer",
          }}
        >
          <span>$ npx -y @velocity-ui-labs/mcp</span>
          <span style={{ color: "var(--accent)", fontFamily: "sans-serif", fontWeight: 600 }}>
            {copiedMcp ? "Copied" : "Copy"}
          </span>
        </button>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, textAlign: "center" }}>
          {[
            { k: "Components", v: "658+" },
            { k: "Blocks", v: "268+" },
            { k: "MCP Tools", v: "5" },
          ].map((stat) => (
            <div key={stat.k} style={{ padding: "8px 6px", borderRadius: 10, border: "1px solid var(--line)" }}>
              <div style={{ fontSize: 16, fontWeight: 700, fontFamily: "monospace" }}>{stat.v}</div>
              <div style={{ fontSize: 11, color: "var(--muted)" }}>{stat.k}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
const finishes = ["#10b981", "#3b82f6", "#f97316", "#eab308"]
const finishNames = ["Emerald", "Cobalt", "Coral", "Amber"]
const categorySlug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, "-")

function HeroStage({ search }: { search: (q: string) => void }) {
  const [finish, setFinish] = useState(0)
  const [motionOn, setMotionOn] = useState(true)
  const [alerts, setAlerts] = useState(3)
  const [qty, setQty] = useState(2)
  const [rating, setRating] = useState(5)

  const componentCount = catalog.filter((x) => !x.block).length
  const blockCount = catalog.filter((x) => x.block).length

  return (
    <section className="v-hero" aria-label="Velocity UI Overview">
      <a className="v-hero-badge" href="/docs/guide/velocity-mcp">
        <i aria-hidden />
        <span>
          {componentCount} Components · {blockCount} Blocks · Velocity MCP Ready
        </span>
        <ArrowUpRight size={13} />
      </a>
      <h1 aria-label="Ship interfaces at velocity.">
        <HoverLetters>Ship interfaces</HoverLetters>
        <br />
        <HoverLetters>at </HoverLetters>
        <span className="live-switch">
          <AnimatedSwitch
            size="lg"
            label="Toggle hero motion"
            checked={motionOn}
            onCheckedChange={setMotionOn}
            onIcon={<Check size={14} />}
          />
        </span>
        <HoverLetters> velocity.</HoverLetters>
      </h1>
      <p className="v-hero-sub">
        Original React &amp; TypeScript components, full-page blocks, and design tokens across ten ecosystems — ready for
        copy-paste, npm packages, and Velocity MCP.
      </p>
      <div className="v-hero-actions">
        <Explore />
        <a className="v-hero-secondary" href="#blocks">
          Browse blocks <ArrowUpRight size={16} />
        </a>
        <a className="v-hero-secondary" href="/velocity-1/visualizer">
          Open Velocity-1 <ArrowUpRight size={16} />
        </a>
      </div>

      <div className="v-hero-bento">
        <article className="v-hero-card">
          <div className="v-hero-card-head">
            <span>3D Tilt &amp; Surface</span>
            <a href={hrefFor("tilt-card")}>
              Tilt Card <ArrowUpRight size={13} />
            </a>
          </div>
          <div className="v-hero-card-stage">
            <TiltCard glare={motionOn} className="pass" maxTilt={motionOn ? 18 : 0}>
              <div
                style={{
                  borderColor: finishes[finish],
                  boxShadow: `0 12px 34px -16px ${finishes[finish]}`,
                }}
              >
                <b>Velocity</b>
                <AudioLines size={30} style={{ color: finishes[finish] }} />
                <small>
                  EDITION 2026
                  <br />
                  {finishNames[finish].toUpperCase()}
                </small>
                <i />
              </div>
            </TiltCard>
          </div>
          <div className="v-swatches">
            <span style={{ fontSize: 12.5, color: "var(--muted)" }}>
              Finish: <strong style={{ color: "var(--ink)" }}>{finishNames[finish]}</strong>
            </span>
            <div className="v-swatches-dots" role="group" aria-label="Pass finish">
              {finishes.map((color, i) => (
                <button
                  key={color}
                  type="button"
                  aria-label={finishNames[i]}
                  aria-pressed={finish === i}
                  style={{ background: color }}
                  onClick={() => setFinish(i)}
                />
              ))}
            </div>
          </div>
        </article>

        <article className="v-hero-card">
          <div className="v-hero-card-head">
            <span>Command &amp; Search</span>
            <a href={hrefFor("beam-search")}>
              Beam Search <ArrowUpRight size={13} />
            </a>
          </div>
          <div className="v-hero-card-stage" style={{ width: "100%" }}>
            <div style={{ width: "100%", display: "grid", gap: 14 }}>
              <BeamSearch
                theme="dark"
                colorVariant="mono"
                onSubmit={(q) => search(q.trim())}
                placeholder="Search components & blocks..."
                trailing={<span aria-hidden>↵</span>}
              />
              <div className="v-doc-chips">
                {["Buttons", "Cards", "Navigation", "Data display", "Effects"].map((cat) => (
                  <a key={cat} className="v-doc-chip" href={"#components/" + categorySlug(cat)}>
                    {cat}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div style={{ fontSize: 12.5, color: "var(--muted)" }}>
            Press <code style={{ fontFamily: "var(--mono)" }}>⌘K</code> anywhere to jump straight to a component.
          </div>
        </article>

        <article className="v-hero-card">
          <div className="v-hero-card-head">
            <span>Interactive Micro-UX</span>
            <a href={hrefFor("notification-bell")}>
              Notification Bell <ArrowUpRight size={13} />
            </a>
          </div>
          <div className="v-hero-card-stage">
            <div style={{ display: "grid", gap: 16, justifyItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <NotificationBell count={alerts} size="lg" onClick={() => setAlerts(alerts ? 0 : 3)} />
                <QuantityStepper value={qty} min={1} max={12} onValueChange={setQty} />
              </div>
              <StarRating value={rating} onValueChange={setRating} size="md" />
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 12.5, color: "var(--muted)" }}>
            <span>{alerts ? `${alerts} unread alerts` : "All caught up"}</span>
            <span>
              Qty: <strong style={{ color: "var(--ink)" }}>{qty}</strong> · {rating}/5
            </span>
          </div>
        </article>
      </div>
    </section>
  )
}

function EcosystemBar() {
  const componentCount = catalog.filter((x) => !x.block).length
  const blockCount = catalog.filter((x) => x.block).length
  const categoryCount = new Set(catalog.map((x) => x.category)).size
  const ecosystems = [
    "HeroUI",
    "shadcn/ui",
    "Aceternity UI",
    "Magic UI",
    "React Bits",
    "21st.dev",
    "Material UI",
    "Ant Design",
    "Mantine",
    "Tailwind Plus",
  ]
  return (
    <section className="v-eco-bar" aria-label="Library Coverage">
      <div className="v-eco-stats">
        <div className="v-eco-stat">
          <strong>{componentCount}</strong>
          <span>Verified Components</span>
        </div>
        <div className="v-eco-stat">
          <strong>{blockCount}</strong>
          <span>Production Blocks</span>
        </div>
        <div className="v-eco-stat">
          <strong>{categoryCount}</strong>
          <span>Categories</span>
        </div>
        <div className="v-eco-stat">
          <strong>5 Tools</strong>
          <span>Velocity MCP Server</span>
        </div>
      </div>
      <div className="v-eco-logos" aria-label="Reference ecosystems">
        {ecosystems.map((name) => (
          <span key={name}>{name}</span>
        ))}
      </div>
    </section>
  )
}

function CategoryExplorer() {
  const [kind, setKind] = useState<"components" | "blocks">("components")
  const map = new Map<string, number>()
  for (const item of catalog) {
    if (Boolean(item.block) !== (kind === "blocks")) continue
    map.set(item.category, (map.get(item.category) ?? 0) + 1)
  }
  const list = Array.from(map.entries()).sort((a, b) => b[1] - a[1])

  return (
    <section className="edition v-catdir" aria-label="Browse by category">
      <div className="section-top" style={{ marginBottom: 0 }}>
        <h2>Browse by category.</h2>
        <div className="v-doc-tabs" role="group" aria-label="Library kind">
          <button type="button" aria-pressed={kind === "components"} onClick={() => setKind("components")}>
            Components
          </button>
          <button type="button" aria-pressed={kind === "blocks"} onClick={() => setKind("blocks")}>
            Blocks
          </button>
        </div>
      </div>
      <div className="v-catdir-grid">
        {list.map(([cat, count]) => (
          <a key={cat} className="v-catdir-card" href={`#${kind}/${categorySlug(cat)}`}>
            <span>{cat}</span>
            <small>{count}</small>
          </a>
        ))}
      </div>
    </section>
  )
}

export function Home({ save, search }: { save: Save; search: (q: string) => void }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="landing">
        <HeroStage search={search} />
        <EcosystemBar />
        <Wall save={save} search={search} />
        <CategoryExplorer />
        <Assembly />
        <BlockShelf />
        <Movement />
        <Studio />
        <Workflow />
        <EcosystemPulse />
        <Finale />
      </div>
    </MotionConfig>
  )
}
