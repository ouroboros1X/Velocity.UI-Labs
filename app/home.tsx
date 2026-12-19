import { useRef, useState, useEffect, type CSSProperties, type ReactNode } from "react"
import { motion, MotionConfig, useInView, useReducedMotion } from "framer-motion"
import { Github, Linkedin, ArrowRight, ArrowUpRight, RotateCcw, Pause, Play, Check, ArrowUp, Cable, Boxes, Terminal, Sparkles } from "lucide-react"
import { AnimatedSwitch } from "@/components/spectrumui/animated-switch"
import { AvatarStack } from "@/components/spectrumui/avatar-stack"
import { TiltCard } from "@/components/spectrumui/tilt-card"
import { MetalButton } from "@/components/spectrumui/metal-button"
import { SparklineTrend } from "@/components/spectrumui/sparkline-trend"
import { Ticket } from "@/components/velocity/pass"
import { Lights } from "@/components/velocity/aurora"
import { TextStates } from "@/components/spectrumui/text-states"
import dynamic from "next/dynamic"
import { useTheme } from "next-themes"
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
type Save = (family: Family) => ReactNode
function Wall({ save, search }: { save: Save; search: (q: string) => void }) {
  const [guest, choose] = useState("Alex")
  const [unread, set] = useState(3)
  const [color, setColor] = useState(0)
  const [active, activate] = useState(false)
  function exhibit(slug: string, content: ReactNode) {
    const family = familyFor(slug)!
    return (
      <article className={"show-piece show-" + slug}>
        <div className="show-surface">{content}</div>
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
    <section className="showroom">
      <div className="show-heading">
        <h2>Featured components</h2>
        <a href="#components">View all <ArrowRight size={16} /></a>
      </div>
      <div className="show-grid">
        {exhibit("aurora",
          <button className="show-lights" aria-label="Change aurora colors" onClick={() => setColor((color + 1) % 3)}>
            <Lights color={color} />
          </button>,
        )}
        {exhibit("metal-button",
          <MetalButton size="lg" theme="dark" preset={active ? "gold" : "chromatic"} aria-pressed={active} onClick={() => activate(!active)}>
            {active ? <Check size={19} /> : <Sparkles size={19} />}
            {active ? "Gold finish" : "Try gold"}
          </MetalButton>,
        )}
        {exhibit("tilt-card",
          <div className="show-pass"><TiltCard glare={false} maxTilt={22}><Ticket /></TiltCard></div>,
        )}
        {exhibit(
          "avatar-stack",
          <div className="guests">
            <AvatarStack items={people} max={4} onAvatarClick={(p) => choose(p.name)} />
            <TextStates text={guest + " · Studio team"} />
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
        {exhibit("notification-bell",
          <div className="notice">
            <NotificationBell count={unread} size="lg" onClick={() => set(unread ? 0 : 3)} />
            <TextStates text={unread ? "3 new releases" : "All caught up"} />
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
    <section className="motion-room">
      <div className="motion-toolbar">
        <span>Choose a motion style</span>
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
    </section>
  )
}

function Player() {
  return (
      <div className="music-demo">
        <div>
          <h3>Record player</h3>
          <p>Play an original loop. Change the track, tilt the sleeve, or save a favorite.</p>
          <a href={hrefFor("vx-audio-player")}>Audio player ↗</a>
        </div>
        <RecordPlayer />
      </div>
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
  const { resolvedTheme } = useTheme()
  const [override, set] = useState<number>()
  const [mounted, markMounted] = useState(false)
  useEffect(() => markMounted(true), [])
  const mode = override ?? Number(mounted && resolvedTheme === "dark")
  const [accent, paint] = useState(1),
    [radius, round] = useState(1),
    [density, space] = useState(1),
    [surface, fill] = useState(0)
  const [active, toggle] = useState(true),
    [host, invite] = useState("Alex"),
    [joined, join] = useState(false)
  return (
    <section aria-label="Customize an invitation">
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
  const code = `import { AnimatedSwitch } from "velocity-ui-labs/animated-switch"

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
    <section aria-label="Animated Switch code">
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
              <p>Install Velocity UI in your React project.</p>
              <CodePanel code="npm install velocity-ui-labs" language="Shell" />
              <p>Import the styles after Tailwind CSS and add the velocity-ui-labs class to your document root.</p>
              <CodePanel code={'@import "tailwindcss";\n@import "velocity-ui-labs/styles.css";'} language="CSS" />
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
      <section className="home-close">
        <h2>Start with a component.</h2>
        <p>Preview it, make it yours, and take the code.</p>
        <div className="lead-links">
          <a href="#components">Explore components <ArrowRight size={17} /></a>
          <a href="/docs/guide/velocity-mcp"><Cable size={16} /> Set up MCP</a>
        </div>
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
function HeroStage() {
  return (
    <section className="home-lead">
      <div className="lead-inner">
        <div className="lead-copy">
          <a className="lead-news" href="/docs/guide/velocity-mcp">
            <Cable size={15} /> Introducing Velocity MCP <ArrowRight size={14} />
          </a>
          <h1 aria-label="React components with a human touch.">
            <HoverLetters>React components</HoverLetters><br />
            <span><HoverLetters>with a human touch.</HoverLetters></span>
          </h1>
          <p>Try live components and complete layouts, customize the details, and copy the code into your project.</p>
          <div className="lead-links">
            <a href="#components">Explore components <ArrowRight size={17} /></a>
            <a href="#blocks"><Boxes size={17} /> Browse blocks</a>
          </div>
        </div>
      </div>
    </section>
  )
}

const prompts = [
  { label: "Analytics", slug: "sparkline-trend", text: "Show request volume in a compact sparkline with values on hover." },
  { label: "Actions", slug: "morph-button", text: "Add a copy button that shows progress and confirms when the link is copied." },
  { label: "Settings", slug: "animated-switch", text: "Add an animated switch to turn weekly reports on and off." },
]

function EcosystemPulse() {
  const [index, select] = useState(0)
  const [reports, toggle] = useState(true)
  const example = prompts[index]
  return (
    <section className="home-section">
      <div className="show-heading">
        <h2>Velocity MCP</h2>
        <a href="/docs/guide/velocity-mcp">Setup guide <ArrowRight size={16} /></a>
      </div>
      <div className="prompt-browser">
        <div className="prompt-copy">
          <small><Terminal size={16} /> Example prompt</small>
          <p aria-live="polite">{example.text}</p>
          <div className="home-tabs" role="group" aria-label="Choose an MCP example">
            {prompts.map(({label}, i) => (
              <button key={label} aria-pressed={i === index} onClick={() => select(i)}>{label}</button>
            ))}
          </div>
        </div>
        <div className="prompt-result">
          <div>
            {index === 0 && <SparklineTrend label="Requests" />}
            {index === 1 && (
              <MorphButton successLabel="Link copied" loadingLabel="Copying"
                onAction={() => navigator.clipboard.writeText(location.origin + location.pathname + hrefFor(example.slug))}>
                Copy component link
              </MorphButton>
            )}
            {index === 2 && <label>Weekly reports <AnimatedSwitch label="Weekly reports" checked={reports} onCheckedChange={toggle} /></label>}
          </div>
          <a href={hrefFor(example.slug)}>{familyFor(example.slug)!.name} <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </section>
  )
}

const demos = [
  ["Customize", Studio],
  ["Code", Workflow],
  ["Motion", Movement],
  ["Audio", Player],
  ["Dashboard", Assembly],
] as const

function Playground() {
  const [active, select] = useState(0)
  const Demo = demos[active][1]
  return (
    <section className="home-section playground">
      <div className="show-heading">
        <h2>Playground</h2>
        <div className="home-tabs" role="group" aria-label="Choose a demo">
          {demos.map(([label], i) => (
            <button key={label} aria-pressed={active === i} onClick={() => select(i)}>{label}</button>
          ))}
        </div>
      </div>
      <Demo />
    </section>
  )
}

const categorySlug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, "-")

function CategoryExplorer() {
  const [kind, setKind] = useState<"components" | "blocks">("components")
  const map = new Map<string, number>()
  for (const item of catalog) {
    if (Boolean(item.block) !== (kind === "blocks")) continue
    map.set(item.category, (map.get(item.category) ?? 0) + 1)
  }
  const list = Array.from(map.entries()).sort((a, b) => b[1] - a[1])

  return (
    <section className="home-section category-index" aria-label="Browse by category">
      <div className="show-heading">
        <h2>Browse by category</h2>
        <div className="home-tabs" role="group" aria-label="Library kind">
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
        <HeroStage />
        <Wall save={save} search={search} />
        <BlockShelf />
        <Playground />
        <EcosystemPulse />
        <CategoryExplorer />
        <Finale />
      </div>
    </MotionConfig>
  )
}
