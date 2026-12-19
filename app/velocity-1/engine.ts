import Color from "colorjs.io"
export const hex = (c: Color) =>
  c.to("srgb").toGamut().toString({ format: "hex", collapse: false }).slice(0, 7).toUpperCase()
export const ok = (l: number, c: number, h: number) => hex(new Color("oklch", [l, c, h]))
export const ratio = (a: string, b: string) => new Color(a).contrastWCAG21(new Color(b))
export const ink = (a: string) => (ratio(a, "white") > ratio(a, "black") ? "#FFFFFF" : "#000000")
export const modes =
  "Random,Analogous,Complementary,Split complementary,Triadic,Tetradic,Monochromatic,Pastel,Vibrant,Muted,Warm,Cool,Neutral,Earth tones,Dark,Light".split(
    ",",
  )
export function generate(n: number, m = 0, seed = Math.random() * 360) {
  return Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1),
      h =
        seed +
        ([Math.random() * 360, t * 80, [0, 180][i % 2], [0, 150, 210][i % 3], 120 * i, 90 * i, 0][m] ??
          t * 115)
    return ok(
      ([0.74, 0.78, 0.12, 0.36][[7, 15, 14, 13].indexOf(m)] ?? 0.23) +
        t * ([7, 15, 14, 13].includes(m) ? 0.2 : 0.68),
      m === 12 ? 0.012 : m === 8 ? 0.26 : [7, 9, 13].includes(m) ? 0.075 : 0.14,
      [10, 11, 13].includes(m) ? (m === 11 ? 155 : 5) + t * 85 + (seed % 24) : h,
    )
  })
}
export function nameOf(a: string) {
  const [l, c, h] = new Color(a).oklch
  return (
    (l < 0.34 ? "Deep " : l > 0.83 ? "Pale " : c < 0.09 ? "Soft " : "") +
    (c < 0.026
      ? "Slate"
      : "Rose Red Amber Gold Lime Leaf Jade Mint Teal Cyan Azure Blue Indigo Violet Orchid Pink".split(" ")[
          Math.round((h || 0) / 22.5) % 16
        ])
  )
}
export const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]
export function scale(a: string) {
  const [, c, h] = new Color(a).oklch
  return steps.map((_, i) => ok(0.975 - 0.082 * i, c * (0.2 + 0.8 * Math.sin((i * Math.PI) / 10)), h || 0))
}
export function tokens(p: string[], dark = false) {
  const a = p[0],
    b = p[1],
    c = p[2] || b,
    N = scale(ok(0.5, 0.018, new Color(a).oklch[2] || 0)),
    s = scale(a)
  return {
    primary: a,
    secondary: b,
    accent: c,
    background: dark ? N[10] : N[0],
    surface: dark ? N[9] : "#FFFFFF",
    foreground: dark ? N[0] : N[10],
    muted: dark ? N[3] : N[7],
    border: dark ? N[7] : N[2],
    success: "#138258",
    warning: "#D97706",
    error: "#C73345",
    hover: s[6],
    pressed: s[7],
    focus: s[5],
  }
}
export type Roles = Record<string, string>
export function paint(t: Roles) {
  return {
    "--ink": t.foreground,
    "--muted": t.muted,
    "--sheet": t.surface,
    "--well": t.background,
    "--highlight": t.accent,
    "--contrast": ink(t.accent),
    "--edge": t.border,
    "--on": ink(t.primary),
    "--on2": ink(t.secondary),
    "--primary": t.primary,
    "--secondary": t.secondary,
  } as React.CSSProperties
}
export function parse(v: string) {
  let c: Color
  if (/^(hsv|cmyk)\(/i.test(v)) {
    const nums = v
      .slice(v.indexOf("(") + 1, -1)
      .split(/[, ]+/)
      .map((x) => Number(x.replace("%", "")))
    const hsv = /^hsv/i.test(v)
    if (
      !v.endsWith(")") ||
      nums.length !== (hsv ? 3 : 4) ||
      nums.some((x, i) => !Number.isFinite(x) || x < 0 || x > (hsv && !i ? 360 : 100))
    )
      throw Error()
    c = hsv
      ? new Color("hsv", nums as [number, number, number])
      : new Color(
          "srgb",
          nums.slice(0, 3).map((x) => (1 - x / 100) * (1 - nums[3] / 100)) as [number, number, number],
        )
  } else c = new Color(v)
  if (!Number.isFinite(c.alpha) || c.coords.some((x) => !Number.isFinite(x))) throw Error()
  return c
}
export function formats(c: Color) {
  const a = c.to("srgb").toGamut(),
    k = Math.max(...a.coords),
    f = (s: string) => a.to(s).toString({ precision: 5 })
  return {
    HEX: a.toString({ format: "hex", collapse: false }),
    RGB: f("srgb"),
    HSL: f("hsl"),
    HSV:
      "hsv(" +
      a
        .to("hsv")
        .coords.map((x) => Math.round(x || 0))
        .join(", ") +
      ")",
    CMYK:
      "cmyk(" +
      [...a.coords.map((x) => (k ? 1 - x / k : 0)), 1 - k].map((x) => Math.round(x * 100)).join(", ") +
      ")",
    OKLCH: f("oklch"),
    OKLab: f("oklab"),
    CIELAB: f("lab"),
  }
}
export const pack = (p: string[]) => p.map((x) => x.slice(1)).join("-")
export function unpack(v: string | null) {
  return v && /^[a-f0-9]{6}(-[a-f0-9]{6}){1,9}$/i.test(v) ? v.split("-").map((x) => "#" + x) : null
}
export const start = ["#202747", "#7665E8", "#E7D9FB", "#FF785A", "#FFECA7"]
export type State = { p: string[]; locks: boolean[]; roles: Roles }
export const initial: State = { p: start, locks: [], roles: {} }
export const key = "velocity-one-v1"
export const read = () => JSON.parse(localStorage.getItem(key) || "null") as State | null
