import { useState, lazy, Suspense, useEffect } from "react"
import Color from "colorjs.io"
import { type API, base } from "./studio"
import { ok, ink, hex, formats, parse, nameOf, scale, ratio, key, paint, tokens, generate } from "./engine"
import { extensions } from "../extensions"
import { bySlug, hrefFor } from "../catalog"
const Media = lazy(() => import("./media")),
  Export = lazy(() => import("./exporter"))
const categories =
  "Minimal Pastel Vintage Retro Luxury Corporate Nature Ocean Sunset Neon Monochrome Earthy Dark Light SaaS Commerce Finance Healthcare Gaming".split(
    " ",
  )
const seeds = [
  "182028 D5D9CC F7F6EF",
  "CFC6FF F6C7D8 FDEACD BEE9D8",
  "45362D AB7456 D4BA82 78805D",
  "251B53 DC4266 FF9B49 FFCF66",
  "19151E 46334A B09D75 FFEFDE",
  "0D2757 2155D6 84ACFC E8F1FF",
  "173B2C 537D41 B5CE85 F5E4AD",
  "062B48 147693 38BFB3 AAF3DD",
  "542569 D54370 FF785A FFCE84",
  "100D20 592DFF D4FC35 FF48BC",
  "151515 474747 888888 EEEEEE",
  "403422 947042 BC643E F0DEBB",
  "0A0C16 232743 666FFF CCCFFF",
  "FEF8EF F9D5B8 CBA793 443027",
  "4D43EA AAE7FC F1EDFF 16193C",
  "A32146 E44948 FFDDBB 231922",
  "004939 17A574 C7F384 F5FFF4",
  "006887 54C8B5 CFEEE9 F8FCFF",
  "8319E9 F843B8 1DF7EE 160C32",
]
const gallery = seeds.flatMap((s, i) =>
  [0, 1, 2].map((j) => ({
    name: categories[i] + " / 0" + (j + 1),
    p: s
      .split(" ")
      .map((x) => "#" + x)
      .concat(["", "#FFFFFF", "#141421"][j] || [])
      .filter(Boolean),
  })),
)
function Explore({ usePalette, copy, projects, store }: API) {
  const [q, search] = useState(""),
    [n, size] = useState(0),
    [rev, sort] = useState("Curated"),
    [max, more] = useState(12),
    [color, filter] = useState("")
  const rows = gallery.filter(
    (r) =>
      r.name.toLowerCase().includes(q.toLowerCase()) &&
      (!n || r.p.length === n) &&
      (!color || r.p.some((x) => new Color(x).deltaE(new Color(color), "OK") < 0.16)),
  )
  if (rev === "Name") rows.sort((a, b) => a.name.localeCompare(b.name))
  if (rev === "Largest") rows.sort((a, b) => b.p.length - a.p.length)
  return (
    <>
      <div className="bar">
        <input placeholder="Search palettes" list="cats" value={q} onChange={(e) => search(e.target.value)} />
        <datalist id="cats">
          {categories.map((x) => (
            <option key={x}>{x}</option>
          ))}
        </datalist>
        <select aria-label="Size" onChange={(e) => size(+e.target.value)}>
          <option value="0">All sizes</option>
          {[3, 4, 5].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
        <select aria-label="Sort" onChange={(e) => sort(e.target.value)}>
          <option>Curated</option>
          <option>Name</option>
          <option>Largest</option>
        </select>
        Near <input type="color" value={color || "#4444FF"} onChange={(e) => filter(e.target.value)} />
        <button onClick={() => filter("")}>Clear color</button>
      </div>
      <div className="grid1">
        {rows.slice(0, max).map((r) => {
          const saved = projects.find((x) => x.name === r.name && x.folder === "Favorites")
          return (
            <article key={r.name}>
              {r.name}
              <button
                onClick={() =>
                  store(
                    saved
                      ? projects.filter((x) => x !== saved)
                      : [
                          {
                            ...r,
                            locks: [],
                            roles: {},
                            folder: "Favorites",
                            notes: "",
                            tool: "generate",
                            extra: "",
                          },
                          ...projects,
                        ],
                  )
                }
              >
                {saved ? "♥" : "♡"}
              </button>
              <div className="mini" style={{ height: 155 }}>
                {r.p.map((x) => (
                  <button key={x} style={{ background: x }} title={x} onClick={() => copy(x)} />
                ))}
              </div>
              <button onClick={() => copy(r.p.join(" "))}>Copy</button>
              {["generate", "visualizer", "export"].map((x) => (
                <button key={x} onClick={() => usePalette(r.p, x)}>
                  {x}
                </button>
              ))}
            </article>
          )
        })}
      </div>
      {rows.length > max ? (
        <button onClick={() => more(max + 12)}>Load more</button>
      ) : (
        !rows.length && "No matching palettes"
      )}
    </>
  )
}
function Saved({ projects, store }: API) {
 const [deleting,ask]=useState(-1)
  const [q, search] = useState("")
  return (
    <>
      <p>Stored in this browser. Give projects the same collection name to group them.</p>
      <input placeholder="Search projects or tags" onChange={(e) => search(e.target.value)} />
      {projects.length>0&&<form className="bar" onSubmit={e=>{e.preventDefault();const f=new FormData(e.currentTarget),b=String(f.get("new")).trim();if(b)store(projects.map(x=>x.folder===f.get("old")?{...x,folder:b}:x))}}><select name="old" aria-label="Collection">{Array.from(new Set(projects.map(x=>x.folder))).map(x=><option key={x}>{x}</option>)}</select><input name="new" placeholder="New collection name" required/><button>Rename collection</button></form>}
      <div className="grid1">
        {projects.map(
          (r, i) =>
            JSON.stringify(r).toLowerCase().includes(q.toLowerCase()) && (
              <article key={i}>
                {(["name", "folder", "notes"] as const).map((k, j) => (
                  <label key={k} className="bar">
                    {["Project", "Collection", "Notes & tags"][j]}
                    <input
                      value={r[k]}
                      onChange={(e) =>
                        store(projects.map((x, l) => (l === i ? { ...x, [k]: e.target.value } : x)))
                      }
                    />
                  </label>
                ))}
                <div className="mini">
                  {r.p.map((x, j) => (
                    <input
                      key={j}
                      aria-label="Edit saved color"
                      type="color"
                      value={x}
                      onChange={(e) =>
                        store(
                          projects.map((v, l) =>
                            l === i ? { ...v, p: v.p.map((a, b) => (j === b ? e.target.value : a)) } : v,
                          ),
                        )
                      }
                    />
                  ))}
                </div>
                <button
                  onClick={() => {
                    localStorage.setItem(key, JSON.stringify(r))
                    sessionStorage.gradient1 = r.extra
                    location.assign(base + r.tool)
                  }}
                >
                  Open {r.tool}
                </button>
                <button onClick={() => store([...projects, { ...r, name: r.name + " copy" }])}>
                  Duplicate
                </button>
                <button
                  onClick={() => {
                    if(deleting===i){store(projects.filter(x=>x!==r));ask(-1)}else ask(i)
                  }}
                >
                  {deleting===i?"Confirm delete":"Delete"}
                </button>
              </article>
            ),
        )}
      </div>
    </>
  )
}
function Picker({ state: { p }, color, copy, usePalette, tool }: API) {
  const [v, set] = useState(color ? "#" + color : p[0]),
    [history, remember] = useState<string[]>(JSON.parse(localStorage.colorHistory || "[]"))
  let c: Color | null = null
  try {
    c = parse(v)
  } catch {}
  const a = c?.to("srgb").toGamut() || new Color(p[0]),
    x = hex(a),
    vals = formats(a)
  function pick(y: string) {
    set(y)
    const h = [...new Set([x, ...history])].slice(0, 10)
    remember(h)
    localStorage.colorHistory = JSON.stringify(h)
  }
  const [l, ch, h] = a.oklch
  const groups: Record<string, string[]> = {
    Analogous: generate(5, 1, (h || 0) - 40),
    Triadic: generate(3, 4, h || 0),
    Complement: [x, ok(l, ch, (h || 0) + 180)],
    Scale: scale(x),
    History: history,
  }
  for (const k of ["white", "black", "gray"])
    groups[k === "white" ? "Tints" : k === "black" ? "Shades" : "Tones"] = Array.from({ length: 6 }, (_, i) =>
      hex(a.mix(k, (i + 1) / 7, { space: "oklch" })),
    )
  return (
    <>
      <div className="bar">
        <input aria-label="Color value" value={v} onChange={(e) => set(e.target.value)} />
        <input type="color" aria-label="Picker" value={x} onChange={(e) => pick(e.target.value)} />
        {"EyeDropper" in window && (
          <button
            onClick={async () => {
              try {
                pick((await new (window as any).EyeDropper().open()).sRGBHex)
              } catch {}
            }}
          >
            Eyedropper
          </button>
        )}
        {!c ? <strong role="alert">Invalid color</strong> : !c.inGamut("srgb") ? "Mapped to sRGB" : ""}
      </div>
      {c && (
        <>
          <div className="grid1">
            <article>
              <div className="show" style={{ background: vals.HEX, color: ink(x) }}>
                <h2>{nameOf(x)}</h2>
                {x} · Use {ink(x)} text · {ratio(x, ink(x)).toFixed(2)}:1
              </div>
              <button onClick={() => usePalette([x, ...p.slice(1)], "generate")}>Use in generator</button>
              <a href={base + "color-picker/" + x.slice(1)}>Picker ↗</a>
            </article>
            {tool !== "converter" && (
              <article>
                <div className="bar">
                  {[true, false].map((w) => (
                    <div
                      key={+w}
                      style={{
                        width: 132,
                        height: 132,
                        touchAction: "none",
                        borderRadius: w ? "50%" : 10,
                        background: w
                          ? "radial-gradient(white,transparent 70%),conic-gradient(red,yellow,lime,cyan,blue,magenta,red)"
                          : "linear-gradient(transparent,black),linear-gradient(90deg,white,hsl(" +
                            (a.hsl[0] || 0) +
                            " 100% 50%))",
                      }}
                      onPointerMove={(e) => {
                        if (e.buttons)
                          e.currentTarget.dispatchEvent(
                            new MouseEvent("click", {
                              clientX: e.clientX,
                              clientY: e.clientY,
                              bubbles: true,
                            }),
                          )
                      }}
                      onClick={(e) => {
                        const r = e.currentTarget.getBoundingClientRect(),
                          u = (e.clientX - r.left) / r.width,
                          b = (e.clientY - r.top) / r.height
                        pick(
                          hex(
                            new Color(
                              "hsv",
                              w
                                ? [
                                    ((Math.atan2(u - 0.5, 0.5 - b) * 180) / Math.PI + 360) % 360,
                                    Math.min(100, 200 * Math.hypot(u - 0.5, b - 0.5)),
                                    100,
                                  ]
                                : [a.hsl[0] || 0, u * 100, 100 - b * 100],
                            ),
                          ),
                        )
                      }}
                    />
                  ))}
                </div>
                {["Hue", "Saturation", "Lightness", "Brightness", "Chroma", "Alpha"].map((name, i) => {
                  const space = i === 3 ? "hsv" : i === 4 ? "oklch" : "hsl",
                    j = [0, 1, 2, 2, 1, 0][i],
                    b = a.to(space)
                  return (
                    <label key={name} className="bar">
                      {name}
                      <input
                        type="range"
                        step=".001"
                        max={[360, 100, 100, 100, 0.4, 1][i]}
                        value={i === 5 ? a.alpha : b.coords[j] || 0}
                        onChange={(e) => {
                          if (i === 5) b.alpha = +e.target.value
                          else b.coords[j] = +e.target.value
                          set(formats(b).HEX)
                        }}
                      />
                    </label>
                  )
                })}
              </article>
            )}
            <article>
              {Object.entries(vals).map(([k, y]) => (
                <div className="bar" key={k}>
                  {k}
                  <button onClick={() => copy(y)}>{y}</button>
                </div>
              ))}
              <button onClick={() => copy(Object.values(vals).join("\n"))}>Copy all</button>
              <p>
                CMYK is approximate without a print profile. HSV and CMYK omit alpha. Palette swatches use
                opaque sRGB.
              </p>
            </article>
          </div>
          <div className="grid1">
            {Object.entries(groups).map(
              ([k, r]) =>
                r.length > 0 && (
                  <article key={k}>
                    {k}
                    <div className="mini">
                      {r.map((y, i) => (
                        <button key={i} title={y} style={{ background: y }} onClick={() => pick(y)} />
                      ))}
                    </div>
                    {r.length > 1 && <button onClick={() => usePalette(r, "generate")}>Open palette</button>}
                  </article>
                ),
            )}
          </div>
        </>
      )}
    </>
  )
}
export function Sample({ a, b }: { a: string; b: string }) {
  return (
    <div className="show" style={{ background: b, color: a }}>
      <h2>Studio North</h2>
      <span>✳ Independent design practice</span>
      <a href="#contact" style={{ textDecoration: "underline" }}>
        Contact us
      </a>
      <input id="contact" aria-label="Email" placeholder="Email" style={{ background: b, color: a }} />
      <button style={{ background: a, color: b }}>Subscribe</button>
    </div>
  )
}
function Contrast({ state: { p } }: API) {
  const [a, set] = useState(p[0]),
    [b, bg] = useState(p[p.length - 1]),
    r = ratio(a, b)
  return (
    <>
      <div className="bar">
        Text <input type="color" value={a} onChange={(e) => set(e.target.value)} />
        <button
          onClick={() => {
            set(b)
            bg(a)
          }}
        >
          Swap
        </button>{" "}
        Background
        <input type="color" value={b} onChange={(e) => bg(e.target.value)} />
      </div>
      <div className="grid1">
        <Sample a={a} b={b} />
        <article>
          <h2>{r.toFixed(2)} : 1</h2>
          {["AA normal", "AA large", "AAA normal", "AAA large", "Non-text"].map((x, i) => (
            <p key={x}>
              {x} · {r >= [4.5, 3, 7, 4.5, 3][i] ? "Pass" : "Fail"}
            </p>
          ))}
          <button onClick={() => set(ink(b))}>
            Use {ink(b)} · {ratio(ink(b), b).toFixed(2)}:1
          </button>
        </article>
      </div>
      <h2>Pair matrix</h2>
      <div style={{ overflow: "auto" }}>
        {p.map((x, i) => (
          <div key={i} style={{ display: "flex" }}>
            {p.map((y, j) => (
              <button
                key={j}
                style={{ background: y, color: ink(y), minWidth: 76 }}
                title={x + " on " + y}
                onClick={() => {
                  set(x)
                  bg(y)
                }}
              >
                {ratio(x, y).toFixed(2)}
              </button>
            ))}
          </div>
        ))}
      </div>
    </>
  )
}
function Visual({ state, update, copy, save, tool }: API) {
  const [slug, set] = useState(new URLSearchParams(location.hash.split("?")[1]).get("demo") || "vx-dashboard"),
    [dark, toggle] = useState(false),
    [source, show] = useState("")
  const item = bySlug.get(slug),
    View = extensions[slug],
    t = { ...tokens(state.p, dark), ...state.roles }
  useEffect(() => show(""), [slug])
  return (
    <>
      <div className="bar">
        <select aria-label="Interface" value={slug} onChange={(e) => set(e.target.value)}>
          {Object.keys(extensions).map((x) => (
            <option key={x} value={x}>
              {bySlug.get(x)?.name}
            </option>
          ))}
        </select>
        <button onClick={() => toggle(!dark)}>Preview {dark ? "light" : "dark"}</button>
        <button onClick={() => save("system")}>Save system</button>
        <a href={base + "export"}>Export to project ↗</a>
      </div>
      {View && item && (
        <>
          <div
            className="stage"
            style={{
              ...paint(t),
              padding: "3vw",
              background: t.background,
              colorScheme: dark ? "dark" : "light",
            }}
          >
            {item.hero && <link rel="stylesheet" href="/examples/heroui.css" />}
            <Suspense fallback="Loading…">
              <View />
            </Suspense>
          </div>
          <a href={"/" + hrefFor(slug)}>Open in Velocity UI ↗</a>
          <button onClick={async () => show(await (await fetch("/examples/" + slug + ".txt")).text())}>
            Inspect source
          </button>
          {source && (
            <>
              <button onClick={() => copy(source)}>Copy source</button>
              <pre>{source}</pre>
            </>
          )}
        </>
      )}
      <h2>Semantic colors</h2>
      <button onClick={() => update({ ...state, roles: {} })}>Reset overrides</button>
      <div className="grid1">
        {Object.entries(t).map(([k, v]) => (
          <label key={k}>
            {k}{" "}
            <input
              type="color"
              value={v}
              onChange={(e) => update({ ...state, roles: { ...state.roles, [k]: e.target.value } })}
            />{" "}
            {v}
          </label>
        ))}
      </div>
      {tool === "design-system" &&
        Object.entries(t)
          .slice(0, 4)
          .map(([k, x]) => (
            <article key={k}>
              {k} · 50 – 950
              <div className="mini">
                {scale(x).map((y) => (
                  <button key={y} title={y} onClick={() => copy(y)} style={{ background: y }} />
                ))}
              </div>
            </article>
          ))}
    </>
  )
}
export default function Tools(a: API) {
  switch (a.tool) {
    case "explore":
      return <Explore {...a} />
    case "collections":
      return <Saved {...a} />
    case "contrast":
      return <Contrast {...a} />
    case "design-system":
    case "visualizer":
      return <Visual {...a} />
    case "export":
      return <Export {...a} />
    case "image-picker":
    case "gradients":
    case "simulation":
      return <Media {...a} />
    default:
      return <Picker {...a} />
  }
}
