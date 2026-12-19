// Register an authored website component. Usage: node scripts/register-website-component.mjs <descriptor.json>
import { readFileSync, writeFileSync, existsSync } from "node:fs"
import assert from "node:assert/strict"
const read = p => JSON.parse(readFileSync(p, "utf8"))
const write = (p, v) => writeFileSync(p, JSON.stringify(v, null, 2) + "\n")
const { slug, name, category, description, exportName } = read(process.argv[2])
assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))
assert(/^[A-Z][A-Za-z0-9]*$/.test(exportName))
const source = `components/spectrumui/${slug}.tsx`
const demo = `app/registry/${slug}/${slug}-demo.tsx`
assert(existsSync(source) && existsSync(demo) && existsSync(`app/registry/${slug}/${slug}.tsx`))
const catalog = read("content/component-catalog.json")
const registry = read("registry.json")
assert(!catalog.some(x => x.slug === slug) && !registry.items.some(x => x.name === slug))
const before = { catalog: catalog.length, registry: registry.items.length }
const file = { path: source, type: "registry:component", target: source }
const item = { name: slug, type: "registry:component", title: name, description, files: [file] }
for (const path of ["registry.json", "public/r/registry.json"]) {
  const data = read(path)
  data.items.push(item)
  data.items.sort((a, b) => a.name.localeCompare(b.name))
  write(path, data)
}
write(`public/r/${slug}.json`, { ...item, files: [{ ...file, content: readFileSync(source, "utf8") }] })
catalog.push({ slug, name, description, category, new: true })
write("content/component-catalog.json", catalog)
write(`content/docs/${slug}.json`, {
  id: slug, name, category, block: false, route: `#ui/${slug}`,
  variants: [{ id: slug, route: `#ui/${slug}`, label: name, description, source: demo,
    entry: "default", dependencies: [], install: "", parts: [{ names: [exportName], file: source }] }],
})
function edit(path, transform) {
  const old = readFileSync(path, "utf8"), next = transform(old)
  assert.notEqual(old, next, path)
  writeFileSync(path, next)
}
edit("app/previews.ts", s => s.replace("export const previews: Record<string, ComponentType> = {",
  `export const previews: Record<string, ComponentType> = {\n  "${slug}": lazy(() => import("@/${demo.slice(0,-4)}")),`))
edit("app/catalog.ts", s => s.replace("const originalComponents = new Set([", `const originalComponents = new Set(["${slug}", `))
// These assertions deliberately track authored inventory changes.
edit("build-examples.mjs", s => s.replace(/assert\.equal\(nonExt\.size, (\d+)\)/, (_, n) => `assert.equal(nonExt.size, ${Number(n)+1})`))
const resourceCount = read("registry.json").items.length
edit("verify.mjs", s => s
  .replace(/assert\.equal\(names\.size, \d+\)/, `assert.equal(names.size, ${resourceCount})`)
  .replace(/assert\.equal\(resources\.length, (\d+)\)/, (_, n) => `assert.equal(resources.length, ${Number(n)+1})`)
  .replace(/assert\.equal\(components\.length, \d+\)/, `assert.equal(components.length, ${catalog.length})`)
  .replace(/(\.\.\.blocks\]\.map\(x => x\.slug\)\)\.size, )\d+/, (_, a) => a + (catalog.length + read("content/block-catalog.json").blocks.length))
  .replace(/(\.\.\.ace\]\.map\(x=>x\.slug\)\)\.size,)\d+/, (_, a) => a + (catalog.length + read("content/block-catalog.json").blocks.length + read("content/shadcn.json").length + read("content/aceternity.json").length))
  .replace(/console\.log\("\d+ registry entries, \d+ resource files, \d+ components and \d+ blocks verified"\)/,
    'console.log(names.size, "registry entries,", resources.length, "resources,", components.length, "components and", blocks.length, "blocks verified")'))
console.log("Registered", slug, "from", before.catalog, "to", catalog.length)
