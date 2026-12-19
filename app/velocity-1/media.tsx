import { useState, useRef, useEffect } from "react"
import Color from "colorjs.io"
import { type API, base } from "./studio"
import { hex, generate, ink } from "./engine"
import { Sample } from "./tools"
// Machado, Oliveira & Fernandes, linear RGB matrices at severity 1.0 and 0.5
const matrices: Record<string, number[]> = {
  Protanopia: [0.152286, 1.052583, -0.204868, 0.114503, 0.786281, 0.099216, -0.003882, -0.048116, 1.051998],
  Protanomaly: [0.458064, 0.679578, -0.137642, 0.092785, 0.846313, 0.060902, -0.007494, -0.016807, 1.024301],
  Deuteranopia: [0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.01182, 0.04294, 0.968881],
  Deuteranomaly: [0.547494, 0.607765, -0.155259, 0.181692, 0.781742, 0.036566, -0.01041, 0.027275, 0.983136],
  Tritanopia: [1.255528, -0.076749, -0.178779, -0.078411, 0.930809, 0.147602, 0.004733, 0.691367, 0.3039],
  Tritanomaly: [1.017277, 0.027029, -0.044306, -0.006113, 0.958479, 0.047634, 0.006379, 0.248708, 0.744913],
  Achromatopsia: Array(3).fill([0.2126, 0.7152, 0.0722]).flat(),
}
function transform(v: number[], m: number[]) {
  const a = v.map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4))
  return [0, 3, 6].map((i) => {
    const y = Math.max(0, Math.min(1, a[0] * m[i] + a[1] * m[i + 1] + a[2] * m[i + 2]))
    return y < 0.0031308 ? 12.92 * y : 1.055 * y ** (1 / 2.4) - 0.055
  })
}
function ImageTool({ tool, state: { p }, usePalette, save, edit }: API) {
  const sim = tool === "simulation",
    [mode, set] = useState("Protanopia"),
    [n, size] = useState(5),
    [points, mark] = useState<number[][]>([]),
    [active, focus] = useState(0),
    [loaded, load] = useState(false),
    src = useRef<HTMLCanvasElement>(null),
    dst = useRef<HTMLCanvasElement>(null)
  function extract(count: number) {
    const canvas = src.current!,
      { width: w, height: h } = canvas,
      d = canvas.getContext("2d")!.getImageData(0, 0, w, h).data
    const samples: number[][] = []
    for (let i = 0; i < d.length; i += 4 * Math.max(1, Math.floor((w * h) / 6000)))
      if (d[i + 3] > 128) samples.push([d[i], d[i + 1], d[i + 2], (i / 4) % w, Math.floor(i / 4 / w)])
    if (!samples.length) return
    const dist = (x: number[], y: number[]) => (x[0] - y[0]) ** 2 + (x[1] - y[1]) ** 2 + (x[2] - y[2]) ** 2
    let centers = [samples[0]]
    while (centers.length < count) {
      let far = -1,
        best = samples[0]
      for (const s of samples) {
        const v = Math.min(...centers.map((c) => dist(s, c)))
        if (v > far) {
          far = v
          best = s
        }
      }
      centers.push(best)
    }
    for (let i = 0; i < 7; i++) {
      const sums = centers.map(() => [0, 0, 0, 0])
      for (const s of samples) {
        let j = 0
        centers.forEach((c, k) => {
          if (dist(s, c) < dist(s, centers[j])) j = k
        })
        for (let k = 0; k < 3; k++) sums[j][k] += s[k]
        sums[j][3]++
      }
      centers = sums.map((s, j) => (s[3] ? s.slice(0, 3).map((x) => x / s[3]) : centers[j]))
    }
    const picks = centers.map((c) => samples.reduce((a, b) => (dist(c, a) < dist(c, b) ? a : b)))
    mark(picks.map((s) => [s[3] / w, s[4] / h]))
    focus(0)
    usePalette(
      picks.map((s) => hex(new Color("srgb", s.slice(0, 3).map((v) => v / 255) as [number, number, number]))),
    )
  }
  function simulate() {
    if (!dst.current) return
    const a = src.current!,
      b = dst.current
    b.width = a.width
    b.height = a.height
    const data = a.getContext("2d")!.getImageData(0, 0, a.width, a.height),
      d = data.data
    for (let i = 0; i < d.length; i += 4) {
      const v = transform([d[i] / 255, d[i + 1] / 255, d[i + 2] / 255], matrices[mode])
      for (let j = 0; j < 3; j++) d[i + j] = 255 * v[j]
    }
    b.getContext("2d")!.putImageData(data, 0, 0)
  }
  async function file(f?: File) {
    if (!f) return
    try {
      const im = await createImageBitmap(f),
        a = src.current!,
        s = Math.min(1, 950 / Math.max(im.width, im.height))
      a.width = Math.max(1, im.width * s)
      a.height = Math.max(1, im.height * s)
      a.getContext("2d")!.drawImage(im, 0, 0, a.width, a.height)
      im.close()
      load(true)
      if (sim) simulate()
      else extract(n)
    } catch {
      alert("Choose a readable image")
    }
  }
  useEffect(() => {
    if (sim && loaded) simulate()
  }, [mode])
  useEffect(() => {
    function paste(e: ClipboardEvent) {
      file(e.clipboardData?.files[0])
    }
    window.addEventListener("paste", paste)
    return () => window.removeEventListener("paste", paste)
  })
  return (
    <>
      <article
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault()
          file(e.dataTransfer.files[0])
        }}
      >
        Drop, paste or choose an image · Processed locally{" "}
        <input type="file" accept="image/*" onChange={(e) => file(e.target.files?.[0])} />
        {sim ? (
          <select value={mode} onChange={(e) => set(e.target.value)}>
            {Object.keys(matrices).map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        ) : (
          <label>
            {n} colors
            <input
              type="range"
              min="2"
              max="10"
              value={n}
              onChange={(e) => {
                size(+e.target.value)
                if (loaded) extract(+e.target.value)
              }}
            />
          </label>
        )}
      </article>
      <div className="grid1">
        <div style={{ position: "relative", alignSelf: "start" }}>
          <canvas
            ref={src}
            hidden={!loaded}
            style={{ width: "100%", touchAction: "none" }}
            onPointerDown={(e) => {
              if (sim) return
              const a = e.currentTarget,
                r = a.getBoundingClientRect(),
                u = (e.clientX - r.left) / r.width,
                v = (e.clientY - r.top) / r.height
              const rgb = a.getContext("2d")!.getImageData(u * a.width, v * a.height, 1, 1).data
              usePalette(
                p.map((x, i) =>
                  i === active
                    ? hex(
                        new Color(
                          "srgb",
                          Array.from(rgb.slice(0, 3)).map((y) => y / 255) as [number, number, number],
                        ),
                      )
                    : x,
                ),
              )
              mark(p.map((_, i) => (i === active ? [u, v] : points[i] || [0, 0])))
            }}
          />
          {!sim &&
            points.map(([u, v], i) => (
              <button
                key={i}
                onClick={() => focus(i)}
                style={{
                  position: "absolute",
                  transform: "translate(-50%,-50%)",
                  left: Math.min(96, Math.max(4, u * 100)) + "%",
                  top: Math.min(96, Math.max(4, v * 100)) + "%",
                  background: p[i],
                  color: ink(p[i]),
                  border: active === i ? "3px solid white" : "1px solid black",
                }}
              >
                {i + 1}
              </button>
            ))}
        </div>
        {sim && <canvas hidden={!loaded} ref={dst} style={{ width: "100%" }} />}
      </div>
      {sim ? (
        <div className="grid1">
          {[
            p,
            p.map((x) =>
              hex(
                new Color("srgb", transform(new Color(x).srgb, matrices[mode]) as [number, number, number]),
              ),
            ),
          ].map((r, i) => (
            <article key={i}>
              {i ? mode + " · approximation" : "Original"}
              <div className="mini">
                {r.map((x, j) => (
                  <span key={j} style={{ background: x }} />
                ))}
              </div>
              <Sample a={r[0]} b={r[1]} />
            </article>
          ))}
        </div>
      ) : (
        <>
          <p>Select a point, then click the image to move it. Edit the palette above to refine.</p>
          <button onClick={() => save()}>Save</button>
          <a href={base + "generate"}>Generate</a>
          <a href={base + "export"}>Export</a>
        </>
      )}
    </>
  )
}
function Gradient({ state: { p }, copy, save }: API) {
  const make = (v: string[]) => v.map((x, i) => ({ x, pos: (100 * i) / (v.length - 1), alpha: 100 }))
  const [g, set] = useState<{ kind: string; angle: number; stops: ReturnType<typeof make> }>(() => {
      const s = sessionStorage.gradient1
      return s?.startsWith("{") ? JSON.parse(s) : { kind: "linear", angle: 110, stops: make(p) }
    }),
    [play, toggle] = useState(false)
  const { kind, angle, stops } = g,
    sorted = [...stops].sort((a, b) => a.pos - b.pos),
    colors = sorted.map(
      (s) =>
        s.x +
        Math.round(s.alpha * 2.55)
          .toString(16)
          .padStart(2, "0"),
    )
  const css =
    kind +
    "-gradient(" +
    (kind === "linear" ? angle + "deg," : kind === "conic" ? "from " + angle + "deg," : "circle,") +
    sorted.map((s, i) => colors[i] + " " + s.pos + "%").join(",") +
    ")"
  function download() {
    const c = document.createElement("canvas")
    c.width = 1600
    c.height = 1000
    const ctx = c.getContext("2d")!,
      t = (angle * Math.PI) / 180,
      u = Math.sin(t),
      v = -Math.cos(t),
      d = Math.abs(u) * 800 + Math.abs(v) * 500
    const fill =
      kind === "linear"
        ? ctx.createLinearGradient(800 - u * d, 500 - v * d, 800 + u * d, 500 + v * d)
        : kind === "conic"
          ? ctx.createConicGradient(t - Math.PI / 2, 800, 500)
          : ctx.createRadialGradient(800, 500, 0, 800, 500, Math.hypot(800, 500))
    sorted.forEach((s, i) => fill.addColorStop(s.pos / 100, colors[i]))
    ctx.fillStyle = fill
    ctx.fillRect(0, 0, 1600, 1000)
    const a = document.createElement("a")
    a.download = "gradient.png"
    a.href = c.toDataURL()
    a.click()
  }
  return (
    <>
      <div
        className="show"
        style={{
          backgroundImage: css,
          backgroundSize: play ? "190% 190%" : "100% 100%",
          animation: play ? "vflow 6s infinite" : "none",
        }}
      >
        <button className="solid" onClick={() => toggle(!play)}>
          {play ? "Pause" : "Animate"} gradient
        </button>
      </div>
      <div className="bar">
        <select value={kind} onChange={(e) => set({ ...g, kind: e.target.value })}>
          {["linear", "radial", "conic"].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
        Angle {angle}°
        <input type="range" max="360" value={angle} onChange={(e) => set({ ...g, angle: +e.target.value })} />
        <button onClick={() => set({ ...g, stops: stops.map((s) => ({ ...s, pos: 100 - s.pos })) })}>
          Reverse
        </button>
        <button onClick={() => set({ ...g, stops: make(generate(4, 1)) })}>Randomize</button>
        <button onClick={() => set({ ...g, stops: [...stops, { x: "#ffffff", pos: 50, alpha: 100 }] })}>
          Add stop
        </button>
        <button onClick={() => save(JSON.stringify(g))}>Save</button>
        <button onClick={download}>PNG</button>
        <button onClick={() => copy("background: " + css + ";")}>Copy CSS</button>
      </div>
      {stops.map((s, i) => (
        <div className="bar" key={i}>
          <input
            type="color"
            value={s.x}
            onChange={(e) =>
              set({ ...g, stops: stops.map((a) => (a === s ? { ...s, x: e.target.value } : a)) })
            }
          />
          {(["pos", "alpha"] as const).map((k) => (
            <label key={k}>
              {k} {Math.round(s[k])}%
              <input
                type="range"
                value={s[k]}
                onChange={(e) =>
                  set({ ...g, stops: stops.map((a) => (a === s ? { ...s, [k]: +e.target.value } : a)) })
                }
              />
            </label>
          ))}
          <button
            disabled={stops.length <= 2}
            onClick={() => set({ ...g, stops: stops.filter((a) => a !== s) })}
          >
            Remove
          </button>
        </div>
      ))}
      <div className="grid1">
        {["#5843dd,#fd9999", "#003444,#00c99a", "#fe8945,#ffded4"].map((x) => (
          <button
            key={x}
            style={{ height: 100, background: "linear-gradient(110deg," + x + ")" }}
            title="Apply gradient"
            onClick={() => set({ ...g, stops: make(x.split(",")) })}
          />
        ))}
      </div>
    </>
  )
}
export default function Media(a: API) {
  return a.tool === "gradients" ? <Gradient {...a} /> : <ImageTool {...a} />
}
