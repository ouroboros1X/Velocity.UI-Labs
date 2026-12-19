import { useState } from "react"
import Color from "colorjs.io"
import { type API } from "./studio"
import { tokens, formats, steps, scale, type Roles } from "./engine"
function pdf(p: string[]) {
  const draw = p
    .map(
      (x, i) =>
        new Color(x).srgb.map((n) => n.toFixed(6)).join(" ") +
        " rg " +
        i * 100 +
        " 40 100 280 re f 0 0 0 rg BT /F 13 Tf " +
        (i * 100 + 15) +
        " 16 Td (" +
        x +
        ") Tj ET",
    )
    .join("\n")
  let file = "%PDF-1.4\n",
    xref = "xref\n0 6\n0000000000 65535 f \n"
  const parts = [
    "/Type /Catalog /Pages 2 0 R",
    "/Type /Pages /Kids [3 0 R] /Count 1",
    "/Type /Page /Parent 2 0 R /MediaBox [0 0 " +
      p.length * 100 +
      " 320] /Resources << /Font << /F 4 0 R >> >> /Contents 5 0 R",
    "/Type /Font /Subtype /Type1 /BaseFont /Helvetica",
    "/Length " + draw.length,
  ]
  parts.forEach((s, i) => {
    xref += String(file.length).padStart(10, "0") + " 00000 n \n"
    file +=
      i + 1 + " 0 obj\n<< " + s + " >>\n" + (i === 4 ? "stream\n" + draw + "\nendstream\n" : "") + "endobj\n"
  })
  return file + xref + "trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n" + file.length + "\n%%EOF"
}
function ase(p: string[]) {
  const b = new ArrayBuffer(12 + p.length * 44),
    d = new DataView(b)
  d.setUint32(0, 0x41534546)
  d.setUint16(4, 1)
  d.setUint32(8, p.length)
  p.forEach((x, i) => {
    const k = 12 + i * 44
    d.setUint16(k, 1)
    d.setUint32(k + 2, 38)
    d.setUint16(k + 6, 8)
    ;[...x].forEach((v, j) => d.setUint16(k + 8 + j * 2, v.charCodeAt(0)))
    d.setUint32(k + 24, 0x52474220)
    new Color(x).srgb.forEach((v, j) => d.setFloat32(k + 28 + j * 4, v))
  })
  return b
}
export default function Export({ state: { p, roles }, copy }: API) {
  const [kind, set] = useState("CSS")
  const light: Roles = { ...tokens(p), ...roles },
    dark = { ...tokens(p, true), ...roles },
    all: Roles = { ...light }
  p.forEach((x, i) => (all["color-" + (i + 1)] = x))
  for (const k of ["primary", "secondary", "accent", "background"])
    scale(light[k]).forEach((v, i) => (all[(k === "background" ? "neutral" : k) + "-" + steps[i]] = v))
  const vars = (r: Roles, prefix = "--") =>
    Object.entries(r)
      .map(([k, v]) => "  " + prefix + k + ": " + v + ";")
      .join("\n")
  const json = JSON.stringify({ light: all, dark }, null, 2),
    svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="' +
      p.length * 240 +
      '" height="600">' +
      p.map((x, i) => '<rect x="' + i * 240 + '" width="240" height="600" fill="' + x + '"/>').join("") +
      "</svg>"
  const options: Record<string, [string, string]> = {
    CSS: ["css", ":root {\n" + vars(all) + "\n}\n.dark {\n" + vars(dark) + "\n}"],
    SCSS: ["scss", vars(all, "$") + "\n" + vars(dark, "$dark-")],
    Tailwind: ["js", "export default {theme:{extend:{colors:" + JSON.stringify(all, null, 2) + "}}}"],
    "Tailwind theme": ["css", "@theme {\n" + vars(all, "--color-") + "\n}"],
    JSON: ["json", json],
    JavaScript: ["js", "export const colors = " + json],
    TypeScript: ["ts", "export const colors = " + json + " as const"],
    Tokens: [
      "json",
      JSON.stringify(
        JSON.parse(json),
        (k, v) => (typeof v === "string" && v.startsWith("#") ? { type: "color", value: v.slice(1) } : v),
        2,
      ).replaceAll('"value": "', '"value": "#'),
    ],
    SVG: ["svg", svg],
    PNG: ["png", ""],
    PDF: ["pdf", ""],
    ASE: ["ase", ""],
  }
  for (const k of ["HEX", "RGB", "HSL", "OKLCH"] as const)
    options[k] = ["txt", p.map((x) => formats(new Color(x))[k]).join("\n")]
  const [ext, text] = options[kind]
  function download() {
    const a = document.createElement("a")
    a.download = "velocity-1." + ext
    if (kind === "PNG") {
      const c = document.createElement("canvas")
      c.width = p.length * 240
      c.height = 600
      const ctx = c.getContext("2d")!
      p.forEach((x, i) => {
        ctx.fillStyle = x
        ctx.fillRect(i * 240, 0, 240, 600)
      })
      a.href = c.toDataURL()
    } else a.href = URL.createObjectURL(new Blob([kind === "PDF" ? pdf(p) : kind === "ASE" ? ase(p) : text]))
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 30000)
  }
  return (
    <>
      <div className="bar">
        <select aria-label="Format" value={kind} onChange={(e) => set(e.target.value)}>
          {Object.keys(options).map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
        <button className="solid" onClick={download}>
          Download .{ext}
        </button>
        {text && <button onClick={() => copy(text)}>Copy</button>}
      </div>
      <pre>{text || p.join(" · ")}</pre>
    </>
  )
}
