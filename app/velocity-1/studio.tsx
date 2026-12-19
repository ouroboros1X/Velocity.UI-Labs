"use client"
import { useState, useEffect, useRef, lazy, Suspense } from "react"

import {
  Lock,
  Unlock,
  Copy,
  GripVertical,
  Heart,
  Minus,
  SlidersHorizontal,
  Shuffle,
  Undo,
  Redo,
  SunMoon,
  Keyboard,
  ArrowUpRight,
} from "lucide-react"
import { motion, MotionConfig } from "framer-motion"
import { type State, initial, read, key, modes, generate, ink, nameOf, scale, pack, unpack } from "./engine"
import "./studio.css"
const Tools = lazy(() => import("./tools"))
import {base,title} from "./routes"
export {base}
export type Project = State & { name: string; folder: string; notes: string; tool: string; extra: string }
export type API = {
  state: State
  update: (s: State) => void
  usePalette: (p: string[], url?: string) => void
  copy: (x: string) => void
  save: (extra?: string) => void
  projects: Project[]
  store: (v: Project[]) => void
  color?: string
  tool: string
  edit: (i: number) => void
}
export default function Studio({ tool, color }: { tool: string; color?: string }) {
  const [state, set] = useState(initial),
    [past, back] = useState<State[]>([]),
    [future, forward] = useState<State[]>([]),
    [mode, choose] = useState(1),
    [msg, tell] = useState(""),
    [projects, list] = useState<Project[]>([]),
    [index, select] = useState(-1),
    [favorites, fav] = useState<string[]>([]),
    [ready, activate] = useState(false)
  const { p, locks } = state,

    modal = useRef<HTMLDialogElement>(null),
    drag = useRef(-1),
    timer = useRef(0)
  const home = !tool,
    gen = home || tool === "generate"
  useEffect(() => {
    const shared = unpack(new URLSearchParams(location.hash.split("?")[1]).get("p"))
    set(shared ? { ...initial, p: shared } : read() || initial)
    list(JSON.parse(localStorage.projectsV1 || "[]"))
    fav(JSON.parse(localStorage.starV1 || "[]"))
    activate(true)
  }, [])
  useEffect(() => {
    if (ready) localStorage.setItem(key, JSON.stringify(state))
  }, [state, ready])
  function toast(x: string) {
    tell(x)
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => tell(""), 1800)
  }
  function copy(x: string) {
    navigator.clipboard.writeText(x).then(
      () => toast("Copied"),
      () => toast("Clipboard unavailable"),
    )
  }
  function update(s: State) {
    back([...past.slice(-60), state])
    set(s)
    forward([])
  }
  function usePalette(v: string[], url?: string) {
    const s = { ...initial, p: v }
    update(s)
    if (url) {
      localStorage.setItem(key, JSON.stringify(s))
      location.assign(base + url)
    }
  }
  function store(v: Project[]) {
    localStorage.projectsV1 = JSON.stringify(v)
    list(v)
  }
  function save(extra = "") {
    setExtra(extra)
    saveDialog.current?.showModal()
  }
  const [extra,setExtra]=useState("")
  const saveDialog=useRef<HTMLDialogElement>(null)
  function commit(name:string){
    if (name) {
      store([
        { ...state, name, folder: "Studio", notes: "", tool: extra ? tool : "generate", extra },
        ...projects,
      ])
      toast("Saved to Collections")
    }
  }
  function undo() {
    if (past.length) {
      forward([state, ...future])
      set(past[past.length - 1])
      back(past.slice(0, -1))
    }
  }
  function redo() {
    if (future.length) {
      back([...past, state])
      set(future[0])
      forward(future.slice(1))
    }
  }
  function run() {
    update({ ...state, p: generate(p.length, mode).map((x, i) => (locks[i] ? p[i] : x)) })
  }
  function edit(i: number) {
    select(i)
    modal.current?.showModal()
  }
  function change(x: string) {
    update({ ...state, p: p.map((a, j) => (j === index ? x : a)) })
  }
  function move(i: number, j: number) {
    if (i === j || j < 0 || j >= p.length) return
    const a = p.map((x, k) => ({ x, l: !!locks[k] }))
    a.splice(j, 0, ...a.splice(i, 1))
    update({ ...state, p: a.map((o) => o.x), locks: a.map((o) => o.l) })
  }
  useEffect(() => {
    function press(e: KeyboardEvent) {
      if (saveDialog.current?.open || modal.current?.open || (e.target as Element).closest("input,select,textarea,[contenteditable]"))
        return
      if (e.ctrlKey || e.metaKey) {
        if (e.key.toLowerCase() === "z") {
          e.preventDefault()
          e.shiftKey ? redo() : undo()
        }
        if (e.key === "s") {
          e.preventDefault()
          save()
        }
      } else if (gen && e.code === "Space" && !(e.target as Element).closest("button,a")) {
        e.preventDefault()
        run()
      }
    }
    window.addEventListener("keydown", press)
    return () => window.removeEventListener("keydown", press)
  })
  const api = { state, update, usePalette, save, copy, projects, store, tool, color, edit }
  return (
    <MotionConfig reducedMotion="user">
      <section className="one">
        <div className="color-title"><div><small>Velocity-1</small><h1>{title(tool)}</h1></div>
        <button title="Shortcuts" onClick={()=>edit(-1)}><Keyboard/></button></div>
        {gen ? (
          <>
            <div className="bar">
              <button className="solid" onClick={run}>
                <Shuffle />
                Generate
              </button>
              <select aria-label="Harmony" value={mode} onChange={(e) => choose(+e.target.value)}>
                {modes.map((x, i) => (
                  <option key={x} value={i}>
                    {x}
                  </option>
                ))}
              </select>
              <button disabled={!past.length} aria-label="Undo" title="Undo" onClick={undo}>
                <Undo />
              </button>
              <button disabled={!future.length} aria-label="Redo" title="Redo" onClick={redo}>
                <Redo />
              </button>
              <button
                disabled={p.length >= 10}
                onClick={() => update({ ...state, p: [...p, generate(2, mode)[1]] })}
              >
                + Color
              </button>
              <button onClick={() => copy(p.join(", "))}>Copy all</button>
              <button onClick={() => copy(location.origin + "/" + base + "generate?p=" + pack(p))}>Share</button>
              <button onClick={() => save()}>Save</button>
              <a href={base + "export"}>Export ↗</a>
            </div>
            <div className={"strips " + (home ? "compact" : "")}>
              {p.map((x, i) => (
                <motion.section
                  layout
                  key={i}
                  data-pos={i}
                  style={{ backgroundColor: x, color: ink(x) }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                >
                  <div>
                    <button
                      aria-label={locks[i] ? "Unlock" : "Lock"}
                      title={locks[i] ? "Unlock" : "Lock"}
                      onClick={() => {
                        const l = [...locks]
                        l[i] = !l[i]
                        update({ ...state, locks: l })
                      }}
                    >
                      {locks[i] ? <Lock /> : <Unlock />}
                    </button>
                    <button
                      aria-label="Move"
                      title="Move"
                      style={{ touchAction: "none", cursor: "grab" }}
                      onKeyDown={(e) => {
                        if (e.key.startsWith("Arrow"))
                          move(i, i + (["ArrowRight", "ArrowDown"].includes(e.key) ? 1 : -1))
                      }}
                      onPointerDown={(e) => {
                        drag.current = i
                        e.currentTarget.setPointerCapture(e.pointerId)
                      }}
                      onPointerMove={(e) => {
                        if (drag.current < 0) return
                        const el = document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-pos]")
                        if (el) {
                          const j = Number(el.getAttribute("data-pos"))
                          move(drag.current, j)
                          drag.current = j
                        }
                      }}
                      onPointerCancel={() => (drag.current = -1)}
                      onPointerUp={() => (drag.current = -1)}
                    >
                      <GripVertical />
                    </button>
                  </div>
                  <button className="value" key={x} onClick={() => copy(x)}>
                    {x.slice(1)}
                    <small>{nameOf(x)}</small>
                  </button>
                  <div>
                    <button title="Copy" onClick={() => copy(x)}>
                      <Copy />
                    </button>
                    <button title="Edit and shades" onClick={() => edit(i)}>
                      <SlidersHorizontal />
                    </button>
                    <button
                      title="Favorite"
                      onClick={() => {
                        const f = favorites.includes(x) ? favorites.filter((a) => a !== x) : [x, ...favorites]
                        fav(f)
                        localStorage.starV1 = JSON.stringify(f)
                      }}
                    >
                      <Heart fill={favorites.includes(x) ? "currentColor" : "none"} />
                    </button>
                    <button
                      title="Remove"
                      disabled={p.length <= 2}
                      onClick={() =>
                        update({
                          ...state,
                          p: p.filter((_, k) => k !== i),
                          locks: p.map((_, k) => !!locks[k]).filter((_, k) => k !== i),
                        })
                      }
                    >
                      <Minus />
                    </button>
                  </div>
                </motion.section>
              ))}
            </div>
            <div className="bar">
              <span>Space to generate</span>
              <a href={base + "visualizer?demo=vx-meter"}>Preview on components ↗</a>
              <a href={base + "visualizer"}>Preview on blocks ↗</a>
              <a href={base + "design-system"}>Design system ↗</a>
            </div>
          </>
        ) : (
          <>

            <div className="mini">
              {p.map((x, i) => (
                <button key={i} title={x} style={{ background: x }} onClick={() => edit(i)} />
              ))}
            </div>
            <Suspense fallback="Loading…">{ready && <Tools {...api} />}</Suspense>
          </>
        )}
        {favorites.length > 0 && (
          <div className="bar">
            Favorites{" "}
            {favorites.map((x) => (
              <a key={x} style={{ background: x, color: ink(x) }} href={base + "colors/" + x.slice(1)}>
                {x}
              </a>
            ))}
          </div>
        )}

        <dialog ref={saveDialog}><form method="dialog" onSubmit={e=>{commit(String(new FormData(e.currentTarget).get("name")).trim())}}>
        <label>Project name <input name="name" required key={projects.length} defaultValue={"Palette "+(projects.length+1)}/></label>
        <button type="button" onClick={()=>saveDialog.current?.close()}>Cancel</button><button className="solid">Save project</button></form></dialog>
        <dialog ref={modal}>
          <button onClick={() => modal.current?.close()}>Close ×</button>
          {index < 0 ? (
            <p>
              Space · Generate
              <br />⌘ / Ctrl Z · Undo · Shift Z · Redo
              <br />⌘ / Ctrl S · Save palette
              <br />
              Arrow keys on grip · Move
              <br />
              Escape · Close
            </p>
          ) : (
            p[index] && (
              <>
                <input type="color" value={p[index]} onChange={(e) => change(e.target.value)} />
                <input
                  key={p[index]}
                  defaultValue={p[index]}
                  onBlur={(e) => {
                    if (/^#[0-9a-f]{6}$/i.test(e.target.value)) change(e.target.value)
                  }}
                />
                <div className="mini">
                  {scale(p[index]).map((a) => (
                    <button key={a} title={a} style={{ background: a }} onClick={() => change(a)} />
                  ))}
                </div>
                <a href={base + "colors/" + p[index].slice(1)}>Color details ↗</a>
              </>
            )
          )}
        </dialog>
        {msg && <output role="status">{msg}</output>}
      </section>
    </MotionConfig>
  )
}
