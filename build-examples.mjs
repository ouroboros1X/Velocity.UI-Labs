import assert from "node:assert/strict"
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs"
import { dirname, posix } from "node:path"

const read = (p) => readFileSync(p, "utf8")

function parseLazyMap(file, prefix = "") {
  const out = []
  const src = read(file)
  const re = /"([^"]+)":\s*lazy\(\(\)\s*=>\s*import\("@\/([^"]+)"\)(?:\.then\(m\s*=>\s*\(\{default:\s*m\.([A-Za-z0-9_]+)\}\)\))?/g
  let m
  while ((m = re.exec(src))) {
    const target = m[2].endsWith(".tsx") || m[2].endsWith(".ts") ? m[2] : `${m[2]}.tsx`
    out.push([`${prefix}${m[1]}`, { file: target, namedEntry: m[3] || null }])
  }
  return out
}

function resolveImport(fromFile, spec) {
  let base
  if (spec.startsWith("@/")) base = spec.slice(2)
  else if (spec.startsWith(".")) base = posix.normalize(posix.join(dirname(fromFile), spec))
  else return null
  for (const cand of [base, `${base}.tsx`, `${base}.ts`, `${base}.css`, `${base}/index.tsx`, `${base}/index.ts`]) {
    if (existsSync(cand) && statSync(cand).isFile()) return cand
  }
  return null
}

function extractProps(file, isEntry) {
  if (isEntry || !file.endsWith(".tsx")) return []
  const src = read(file)
  const out = []
  const re = /export\s+interface\s+\w*Props\b[\s\S]*?\n\}/g
  let m
  while ((m = re.exec(src))) out.push(m[0])
  return out
}

function pkgName(spec) {
  if (spec.startsWith("@")) {
    const parts = spec.split("/")
    return parts.slice(0, 2).join("/")
  }
  return spec.split("/")[0]
}

const nonExt = new Map([
  ...parseLazyMap("app/previews.ts"),
  ...parseLazyMap("app/block-imports.ts"),
  ...parseLazyMap("app/shadcn.ts", "shadcn-"),
  ["aurora", { file: "components/velocity/aurora.tsx", namedEntry: "Aurora" }],
  ["studio-pass", { file: "components/velocity/pass.tsx", namedEntry: "Pass" }],
])

assert.equal(nonExt.size, 1094 + JSON.parse(read("content/block-catalog.json")).blocks.length)

const all = new Map([
  ...nonExt,
  ...parseLazyMap("app/extensions.ts"),
  // The catalog retains the Toast slug while the preview uses Sonner.
  ["shadcn-toast", { file: "components/shadcn/sonner-demo.tsx", namedEntry: null }],
])

const writtenFiles = new Set()
mkdirSync("public/examples/files", { recursive: true })

for (const [slug, { file: entryFile, namedEntry }] of all) {
  const visited = new Set()
  const pages = []
  const deps = new Set()

  const visit = (file, isEntry) => {
    if (visited.has(file)) return
    visited.add(file)
    const content = read(file)
    pages.push({
      path: file,
      url: `/examples/files/${file}.txt`,
      props: extractProps(file, isEntry),
    })
    if (!writtenFiles.has(file)) {
      const dest = `public/examples/files/${file}.txt`
      mkdirSync(dirname(dest), { recursive: true })
      writeFileSync(dest, content)
      writtenFiles.add(file)
    }
    const impRe = /from\s+["']([^"']+)["']|import\s+["']([^"']+)["']/g
    let im
    while ((im = impRe.exec(content))) {
      const spec = im[1] || im[2]
      if (!spec) continue
      const local = resolveImport(file, spec)
      if (local) visit(local, false)
      else if (!spec.startsWith(".") && !spec.startsWith("@/")) {
        const pkg = pkgName(spec)
        if (!["react", "react-dom", "next", "resizable-v4"].includes(pkg)) deps.add(pkg)
      }
    }
  }

  visit(entryFile, true)
  const entrySrc = read(entryFile)
  let entry = namedEntry || "default"
  if (!namedEntry && !/export\s+default\b/.test(entrySrc)) {
    const nm = entrySrc.match(/export\s+(?:function|const)\s+([A-Za-z0-9_]+)/)
    if (nm) entry = nm[1]
  }
  writeFileSync(`public/examples/${slug}.txt`, entrySrc)
  writeFileSync(
    `public/examples/${slug}.json`,
    JSON.stringify({ pages, entry, dependencies: [...deps].sort() })
  )
}
console.log(`Built ${all.size} example bundles (${writtenFiles.size} source files)`)
await import("./scripts/build-block-registry.mjs")

await import("./scripts/package-block-resources.mjs")
await import("./scripts/build-velocity-originals.mjs")
