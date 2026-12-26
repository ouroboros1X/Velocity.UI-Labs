import { Clock3, Timer, ChartPie, Droplet, SlidersHorizontal, CodeXml, AudioLines, PanelsTopLeft, Orbit } from "lucide-react"
import { VolumeEqControl } from "@/components/velocity/widgets/media/volume-eq-control"
import { HabitStreakMatrix } from "@/components/velocity/widgets/productivity/habit-streak-matrix"
import { ServerUptimeBars } from "@/components/velocity/widgets/analytics/server-uptime-bars"
import { WaterIntakeTracker } from "@/components/velocity/widgets/wellness/water-intake-tracker"
import { ApiLatencyMonitor } from "@/components/velocity/widgets/developer/api-latency-monitor"
import { AnalogStopwatch } from "@/components/velocity/widgets/clocks/analog-stopwatch"
import { CurrentWeatherTile } from "@/components/velocity/widgets/weather/current-weather-tile"
import { MonthlyBudgetDonut } from "@/components/velocity/widgets/finance/monthly-budget-donut"
import { GithubContributionMini } from "@/components/velocity/widgets/developer/github-contribution-mini"
import { MinimalAnalogClock } from "@/components/velocity/widgets/clocks/minimal-analog-clock"
import { StockTickerCard } from "@/components/velocity/widgets/finance/stock-ticker-card"
import { MiniMonthCalendar } from "@/components/velocity/widgets/calendars/mini-month-calendar"
import { useRef, useState, useEffect, type CSSProperties, type ReactNode } from "react"
import { motion, MotionConfig, useInView, useReducedMotion } from "framer-motion"
import { Github, Linkedin, ArrowRight, ArrowUpRight, RotateCcw, Pause, Play, Check, ArrowUp, Cable, Boxes, Terminal, Sparkles } from "lucide-react"
import { AnimatedSwitch } from "@/components/spectrumui/animated-switch"

import { SparklineTrend } from "@/components/spectrumui/sparkline-trend"
import dynamic from "next/dynamic"
import { CodePanel } from "./code-panel"
import { HoverLetters } from "@/components/velocity/hover-letters"
import { Logo } from "./brand"
import { catalog, hrefFor, familyFor, type Family } from "./catalog"
import { RecordPlayer } from "./record"
import { BlockShelf } from "./collection"
import { Assembly } from "./assembly"

import { FlipDigitalClock } from "@/components/velocity/widgets/clocks/flip-digital-clock"
import { DailyGoalsRings } from "@/components/velocity/widgets/productivity/daily-goals-rings"
import { AudioVisualizerTile } from "@/components/velocity/widgets/media/audio-visualizer-tile"
import { SunArcTracker } from "@/components/velocity/widgets/weather/sun-arc-tracker"
import { ColorPaletteWidget } from "@/components/velocity/widgets/design-creator/color-palette-widget"
import { ThermostatDial } from "@/components/velocity/widgets/smart-home/thermostat-dial"

const MorphButton = dynamic(() => import("@/components/spectrumui/morph-button").then((m) => m.MorphButton), {
  ssr: false,
})
type Save = (family: Family) => ReactNode
const widgetRows = [
  [MiniMonthCalendar, FlipDigitalClock, DailyGoalsRings, StockTickerCard, SunArcTracker, MinimalAnalogClock],
  [ColorPaletteWidget, CurrentWeatherTile, GithubContributionMini, ThermostatDial, AudioVisualizerTile, MonthlyBudgetDonut],
  [AnalogStopwatch, HabitStreakMatrix, VolumeEqControl, WaterIntakeTracker, ServerUptimeBars, ApiLatencyMonitor],
]

function Wall() {
  const wall = useRef<HTMLElement>(null)
  const [copies, setCopies] = useState(2)
  useEffect(() => {
    const root = wall.current
    const set = root?.querySelector(".widget-set")
    if (!root || !set) return
    const observer = new ResizeObserver(() => {
      const width = Math.min(...Array.from(root.querySelectorAll(".widget-set:first-child"), row => row.clientWidth))
      if (width) setCopies(Math.ceil(root.clientWidth / width) + 1)
    })
    observer.observe(root)
    observer.observe(set)
    return () => observer.disconnect()
  }, [])
  const visible = useInView(wall, { margin: "100px" })
  return (
    <section ref={wall} className="widget-wall" aria-label="Live widgets" data-paused={!visible}>
      {widgetRows.map((row, i) => (
        <div className="widget-lane" key={i}>
          <div className="widget-track" style={{ "--step": -100 / copies + "%" } as CSSProperties}>
            {Array.from({length: copies}, (_, copy) => (
              <div className="widget-set" key={copy}>
                {row.map((Widget, j) => <Widget key={j} />)}
              </div>
            ))}
          </div>
        </div>
      ))}
      <div className="widget-bar">
        <a href="/widgets">Explore widgets <ArrowRight size={16} /></a>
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
const zones = ["Europe/London", "Asia/Tokyo", "America/New_York"]
const studioWidgets = [
  ["Flip clock", "flip-digital-clock", "City", ["London", "Tokyo", "New York"], Timer],
  ["Analog clock", "minimal-analog-clock", "City", ["London", "Tokyo", "New York"], Clock3],
  ["Monthly budget", "monthly-budget-donut", "Limit", ["$2,500", "$3,500", "$5,000"], ChartPie],
  ["Water tracker", "water-intake-tracker", "Daily goal", ["6 cups", "8 cups", "10 cups"], Droplet],
] as const

function Studio() {
  const [index, select] = useState(0)
  const [choice, choose] = useState(0)
  const [revision, reset] = useState(0)
  const [finish, setFinish] = useState(0)
  const [light, theme] = useState(0)
  const [title, slug, label, values] = studioWidgets[index]
  const surface = (["obsidian", "glass", "elevated"] as const)[finish]
  return (
    <section className="clock-lab" aria-label="Customize a widget">
      <div className="studio-preview">
        <div className="clock-stage" data-light={!!light}>
          <svg aria-hidden="true" viewBox="0 0 900 400" preserveAspectRatio="none">
            {Array.from({length: 48}, (_, n) => (
              <path key={n} d={`M-5 ${84+n*7} C240 ${-75+n*11} 420 ${600-n*4} 905 ${90+n*5}`} />
            ))}
          </svg>
          <span className="studio-live">Live preview</span>
          <div className="studio-object" key={slug + revision}>
            {index === 0 && <FlipDigitalClock timezone={zones[choice]} surface={surface} />}
            {index === 1 && <MinimalAnalogClock timezone={zones[choice]} surface={surface} />}
            {index === 2 && <MonthlyBudgetDonut budgetCap={[2500,3500,5000][choice]} surface={surface} />}
            {index === 3 && <WaterIntakeTracker key={choice} goalGlasses={[6,8,10][choice]} surface={surface} />}
          </div>
        </div>
        <div className="studio-picker" role="group" aria-label="Choose a widget">
          {studioWidgets.map(([name, id, , , Icon], i) => (
            <button key={id} aria-pressed={index === i} onClick={() => {select(i); choose(0)}}>
              <Icon size={17} aria-hidden />{name}
            </button>
          ))}
        </div>
      </div>
      <div className="studio-controls">
        <div className="studio-title">
          <h3>{title}</h3>
          <button aria-label="Reset widget" title="Reset widget" onClick={() => {
            choose(0); setFinish(0); theme(0); reset(n => n + 1)
          }}><RotateCcw size={16}/></button>
        </div>
        <Choices label={label} items={[...values]} index={choice} change={choose} />
        <Choices label="Finish" items={["Obsidian", "Glass", "Raised"]} index={finish} change={setFinish} />
        <Choices label="Backdrop" items={["Dark", "Light"]} index={light} change={theme} />
        <a href={"/widgets?widget=" + slug}>Inspect widget <ArrowUpRight size={16}/></a>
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
            <span>© 2026 Velocity UI. All rights reserved.</span>
          </div>
          <div className="footer-actions">
            <a href="https://github.com/ouroboros1X" target="_blank" rel="noopener noreferrer" aria-label="Vinayak D. on GitHub"><Github size={18} /></a>
            <a href="https://www.linkedin.com/in/vinayakdhemare/" target="_blank" rel="noopener noreferrer" aria-label="Vinayak D. on LinkedIn"><Linkedin size={18} /></a>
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
          <h1 aria-label="React components with a human touch.">
            <HoverLetters>React components</HoverLetters><br />
            <span><HoverLetters>with a human touch.</HoverLetters></span>
          </h1>
          <p>Interactive widgets, components and layouts for React. Try them here, then take the code.</p>
          <div className="lead-links">
            <a href="#components">Explore components <ArrowRight size={17} /></a>
            <a href="/widgets"><Boxes size={17} /> Browse widgets</a>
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
  ["Customize", Studio, SlidersHorizontal],
  ["Code", Workflow, CodeXml],
  ["Motion", Movement, Orbit],
  ["Audio", Player, AudioLines],
  ["Dashboard", Assembly, PanelsTopLeft],
] as const

function Playground() {
  const [active, select] = useState(0)
  const Demo = demos[active][1]
  return (
    <section className="home-section playground">
      <div className="show-heading">
        <h2>Interaction studio</h2>
        <div className="home-tabs" role="group" aria-label="Choose a demo">
          {demos.map(([label, , Icon], i) => (
            <button key={label} aria-pressed={active === i} onClick={() => select(i)}><Icon size={16} aria-hidden />{label}</button>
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
    <section className="home-section category-index" aria-label="Library index">
      <div className="show-heading">
        <h2>Library index</h2>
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

export function Home(_props: { save: Save; search: (q: string) => void }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="landing">
        <HeroStage />
        <Wall />
        <BlockShelf />
        <EcosystemPulse />
        <CategoryExplorer />
        <Finale />
      </div>
    </MotionConfig>
  )
}
