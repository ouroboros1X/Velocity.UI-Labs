import { useRef, useState, useEffect, type CSSProperties } from "react"
import { motion, useReducedMotion, useInView } from "framer-motion"
import { Shuffle, Play, Pause, SkipBack, SkipForward, Repeat2 } from "lucide-react"
import { MetalButton } from "@/components/spectrumui/metal-button"
import { TiltCard } from "@/components/spectrumui/tilt-card"
import { AnimatedSwitch } from "@/components/spectrumui/animated-switch"
import dynamic from "next/dynamic"
const LikeButton = dynamic(() => import("@/components/spectrumui/like-button").then((m) => m.LikeButton), {
  ssr: false,
})

const tracks = [
  { name: "Forma", tone: "#ff511c", notes: [0, 7, 14, 15, 10, 7, 3, 14] },
  { name: "Dune", tone: "#e2b771", notes: [0, 4, 11, 14, 7, 11, 16, 19] },
  { name: "Echo", tone: "#92c8b1", notes: [2, 9, 12, 14, 17, 9, 16, 12] },
]

// Render a short stereo loop locally, only after a play gesture.
function soundtrack(ctx: AudioContext, track: number) {
  const rate = 24000
  const buffer = ctx.createBuffer(2, rate * 16, rate)
  const left = buffer.getChannelData(0)
  const right = buffer.getChannelData(1)
  for (let beat = 0; beat < 64; beat++) {
    const pitch = tracks[track].notes[(beat + 2 * Math.floor(beat / 16)) % 8]
    const base = [110, 87.31, 130.81, 98][Math.floor(beat / 16)]
    const hz = base * 2 ** (pitch / 12)
    for (let j = 0; j < rate; j++) {
      const t = j / rate,
        phase = 2 * Math.PI * t
      const envelope = Math.min(1, t * 80, (1 - t) * 20)
      const note =
        (Math.sin(phase * hz * 2) + 0.26 * Math.sin(phase * hz * 4.01)) * Math.exp(-4 * t) * envelope
      const bass = beat % 4 === 0 ? 0.16 * Math.sin(phase * base) * Math.exp(-3 * t) * envelope : 0
      const idx = ((beat * rate) / 4 + j) % left.length
      const sample = 0.105 * note + bass
      left[idx] += sample
      right[idx] += sample
      left[(idx + rate * 0.25) % left.length] += 0.03 * note
      right[(idx + rate * 0.375) % left.length] += 0.03 * note
    }
  }
  return buffer
}
function Sleeve({ index }: { index: number }) {
  return (
    <TiltCard glare={false} maxTilt={14} className="sleeve">
      <svg viewBox="0 0 360 360" aria-hidden>
        <defs>
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency=".84" numOctaves="3" stitchTiles="stitch" />
          </filter>
        </defs>
        <rect width="360" height="360" fill="var(--wax)" />
        <g
          fill="none"
          stroke="#191712"
          strokeWidth="3.6"
          transform={`translate(181 202) rotate(${-30 + index * 53})`}
        >
          {Array.from({ length: 47 }, (_, i) => (
            <ellipse
              key={i}
              rx={148 - i * 1.84}
              ry={68 - i * 0.72}
              transform={`rotate(${i * 2.7}) translate(0 ${(i - 23) * 2.25})`}
            />
          ))}
        </g>
        <g fill="#161410" fontFamily="var(--font-geist-sans)">
          <text x="15" y="61" fontSize="64" letterSpacing="-5" fontWeight="650">
            {tracks[index].name}
          </text>
          <text x="340" y="31" textAnchor="end" fontSize="12">
            V — 00{index + 1}
          </text>
          <text x="16" y="342" fontSize="10" fontWeight="600">
            VELOCITY SOUND
          </text>
          <text x="340" y="342" textAnchor="end" fontSize="11">
            STEREO / 33⅓
          </text>
        </g>
        <rect
          width="360"
          height="360"
          filter="url(#grain)"
          opacity=".23"
          style={{ mixBlendMode: "multiply" }}
        />
      </svg>
    </TiltCard>
  )
}
export function RecordPlayer() {
  const [index, change] = useState(0)
  const [playing, play] = useState(false)
  const [loop, repeat] = useState(true)
  const [likes, like] = useState<number[]>([])
  const loops = useRef<AudioBuffer[]>([])
  const audio = useRef<AudioContext | null>(null)
  const source = useRef<AudioBufferSourceNode | null>(null)
  const position = useRef(0)
  const stage = useRef<HTMLDivElement>(null)
  const visible = useInView(stage)
  const reduce = useReducedMotion()
  useEffect(
    () => () => {
      source.current?.stop()
      void audio.current?.close()
    },
    [],
  )
  useEffect(() => {
    if (source.current) source.current.loop = loop
  }, [loop])
  function start(n: number, offset = 0) {
    const ctx = (audio.current ??= new AudioContext())
    void ctx.resume()
    source.current?.stop()
    const node = ctx.createBufferSource()
    node.buffer = loops.current[n] ??= soundtrack(ctx, n)
    node.loop = loop
    node.connect(ctx.destination)
    source.current = node
    position.current = ctx.currentTime - offset
    node.onended = () => {
      if (source.current === node) {
        position.current = 0
        play(false)
      }
    }
    node.start(0, offset)
    play(true)
  }
  function skip(step: number) {
    const next = (index + step + 3) % 3
    change(next)
    position.current = 0
    if (playing) start(next)
  }
  function toggle() {
    if (!playing) return start(index, position.current)
    position.current = (audio.current!.currentTime - position.current) % 16
    source.current?.stop()
    source.current = null
    play(false)
  }
  const enter = (x: number, y: number, rotate: number, delay: number) => ({
    initial: { x, y, rotate: rotate + 12, scale: 0.86, opacity: 0 },
    animate: { x: 0, y: 0, rotate, scale: 1, opacity: 1 },
    transition: reduce ? { duration: 0 } : { type: "spring" as const, stiffness: 108, damping: 17, delay },
  })
  return (
    <div
      ref={stage}
      className="record"
      role="group"
      aria-label="Velocity Sound player"
      style={{ "--wax": tracks[index].tone } as CSSProperties}
    >
      <motion.div className="disc" {...enter(-128, 60, 0, 0.26)}>
        <div data-spin={playing && visible}>
          <i />
        </div>
      </motion.div>
      <motion.div className="cover-art" {...enter(40, -70, -9, 0.06)}>
        <Sleeve index={index} />
      </motion.div>
      <motion.div className="shuffle" {...enter(-80, -10, -5, 0.4)}>
        <MetalButton
          preset="silver"
          theme="dark"
          paused={!visible || !!reduce}
          onClick={() => skip(Math.random() < 0.5 ? 1 : 2)}
        >
          <Shuffle size={16} />
          Shuffle
        </MetalButton>
      </motion.div>
      <motion.div className="loop" {...enter(95, -40, 7, 0.49)}>
        <Repeat2 size={18} /> Loop{" "}
        <AnimatedSwitch size="sm" checked={loop} label="Loop track" onCheckedChange={repeat} />
      </motion.div>
      <motion.div className="deck" {...enter(20, 90, 4, 0.31)}>
        <div className="track">
          <div aria-live="polite">
            <b>{tracks[index].name}</b>
            <small>Velocity Sound</small>
          </div>
          <LikeButton
            label="Like track"
            liked={likes.includes(index)}
            onLikedChange={(yes) => like(yes ? [...likes, index] : likes.filter((i) => i !== index))}
          />
        </div>
        <div className="wave" aria-hidden data-playing={playing && visible}>
          {Array.from({ length: 58 }, (_, i) => (
            <i
              key={i}
              style={{
                height: Math.round(18 + 70 * Math.abs(Math.sin(i * 0.21 + index) * Math.cos(i * 1.27))) + "%",
                animationDelay: -i * 0.18 + "s",
              }}
            />
          ))}
        </div>
        <div className="transport">
          <button aria-label="Previous track" onClick={() => skip(-1)}>
            <SkipBack />
          </button>
          <button aria-label={playing ? "Pause" : "Play"} onClick={toggle}>
            {playing ? <Pause /> : <Play />}
          </button>
          <button aria-label="Next track" onClick={() => skip(1)}>
            <SkipForward />
          </button>
        </div>
      </motion.div>
    </div>
  )
}
