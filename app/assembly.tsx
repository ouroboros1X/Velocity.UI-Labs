import { useState, useRef, type ReactNode } from "react"
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion"
import { AudioLines, Search, Download } from "lucide-react"
import { Card } from "@/components/shadcn/card"

import { AnimatedSwitch } from "@/components/spectrumui/animated-switch"

function Piece({
  progress,
  x,
  y,
  angle,
  children,
  delay = 0,
}: {
  progress: MotionValue<number>
  x: number
  y: number
  angle: number
  children: ReactNode
  delay?: number
}) {
  const range = [delay, 0.76 + delay]
  const dx = useTransform(progress, range, [x + "%", "0%"])
  const dy = useTransform(progress, range, [y + "%", "0%"])
  const rotation = useTransform(progress, range, [angle, 0])
  const scale = useTransform(progress, range, [0.82, 1])
  return (
    <motion.div className="piece" style={{ x: dx, y: dy, rotate: rotation, scale }}>
      {children}
    </motion.div>
  )
}
const tracks = ["Forma", "Dune", "Echo"]
const counts = [
  [3504, 2340, 1398],
  [10532, 7140, 3592],
  [39123, 34218, 20839],
]
function Report({ progress }: { progress: MotionValue<number> }) {
  const [period, set] = useState(1)
  const [query, filter] = useState("")
  const [downloads, switchMetric] = useState(false)
  const data = counts[period].map((value) => (downloads ? Math.floor(value * 0.13) : value))
  const total = data.reduce((a, b) => a + b)
  const reveal = useTransform(progress, [0.08, 0.8], [0.22, 1])
  const border = useTransform(progress, [0.25, 0.8], [0, 1])
  const type = useTransform(progress, [0.1, 0.72], [0.52, 1])
  return (
    <div className="report">
      <motion.div className="backing" style={{ opacity: border }} />
      <Piece progress={progress} x={-14} y={-62} angle={-5}>
        <header>
          <b>
            <AudioLines /> Soundroom
          </b>
          <div>
            {["7D", "30D", "90D"].map((label, i) => (
              <button key={label} aria-pressed={i === period} onClick={() => set(i)}>
                {label}
              </button>
            ))}
          </div>
        </header>
      </Piece>
      <Piece progress={progress} x={-14} y={-1} angle={-8} delay={0.08}>
        <Card>
          <div className="report-line">
            <span>{downloads ? "Downloads" : "Plays"}</span>
            <a
              download="soundroom.csv"
              aria-label="Download report"
              href={
                "data:text/csv;charset=utf-8," +
                encodeURIComponent(
                  "Track," +
                    (downloads ? "Downloads" : "Plays") +
                    "\n" +
                    tracks.map((x, i) => x + "," + data[i]).join("\n"),
                )
              }
            >
              <Download size={17} />
            </a>
          </div>
          <motion.strong style={{ opacity: type }} aria-live="polite">
            {total.toLocaleString("en-US")}
          </motion.strong>
          <motion.div className="hist" style={{ scaleX: reveal, originX: 0 }}>
            {Array.from({ length: 32 }, (_, i) => (
              <motion.i
                key={i}
                animate={{
                  height:
                    Math.round(
                      38 + i + Math.sin(i * 0.6 + period) * 16 + Math.cos(i * 2 + Number(downloads)) * 10,
                    ) + "%",
                }}
              />
            ))}
          </motion.div>
        </Card>
      </Piece>
      <Piece progress={progress} x={14} y={2} angle={7} delay={0.04}>
        <Card>
          <label>
            <Search size={16} />
            <input
              placeholder="Filter tracks"
              type="search"
              aria-label="Filter tracks"
              value={query}
              onChange={(e) => filter(e.target.value)}
            />
          </label>
          {tracks.map(
            (track, i) =>
              track.toLowerCase().includes(query.toLowerCase()) && (
                <div key={track} className="report-line">
                  <i />
                  {track}
                  <span>{data[i].toLocaleString("en-US")}</span>
                </div>
              ),
          )}
          {!tracks.some((t) => t.toLowerCase().includes(query.toLowerCase())) && <p>No matching tracks</p>}
        </Card>
      </Piece>
      <Piece progress={progress} x={12} y={70} angle={5} delay={0.1}>
        <footer>
          Show downloads{" "}
          <AnimatedSwitch label="Show downloads" checked={downloads} onCheckedChange={switchMetric} />
        </footer>
      </Piece>
    </div>
  )
}
export function Assembly() {
  const host = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: host, offset: ["start start", "end end"] })
  return (
    <section ref={host} className="assembly">
      <div className="pinned">
        <h2>
          Small components.
          <br />
          Extraordinary experiences.
        </h2>
        <Report progress={scrollYProgress} />
      </div>
    </section>
  )
}
