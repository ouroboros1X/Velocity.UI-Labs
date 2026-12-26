import assert from "node:assert/strict"
import { readFileSync, readdirSync, statSync } from "node:fs"

const read = path => readFileSync(path, "utf8")
const json = path => JSON.parse(read(path))
const { items } = json("registry.json")
const names = new Set(items.map(item => item.name))
const { blocks } = json("content/block-catalog.json")
const originals = blocks.filter(b => b.velocityOriginal)
for (const block of originals) {
  assert(names.has(block.slug), block.slug)
  const resource = json("public/r/" + block.slug + ".json")
  assert.equal(resource.type, "registry:block")
  assert.equal(resource.files[0].content, read("components/blocks/examples/" + block.slug + ".tsx"))
}
assert.equal(names.size, 1469 + originals.length)
assert.deepEqual([...names].sort(), json("public/r/registry.json").items.map(x => x.name).sort())
for (const item of items) {
  assert.equal(json("public/r/" + item.name + ".json").name, item.name)
  for (const file of item.files) assert(statSync(file.path === "app/registry/icon.tsx" ? "components/legacy-icons.tsx" : file.path).size, file.path)
}
const resources = readdirSync("public/r").filter(f => f.endsWith(".json") && f !== "registry.json")
assert.equal(resources.length, 1538 + originals.length)
for (const name of resources) {
  const { files } = json("public/r/" + name)
  assert(files.length, name)
  for (const file of files) {
    assert(file.content?.trim(), name)
    assert(statSync(file.path === "app/registry/icon.tsx" ? "components/legacy-icons.tsx" : file.path).size, file.path)
  }
}
const components = json("content/component-catalog.json")

assert.equal(components.length, 1022)
assert.equal(blocks.length, 242 + originals.length)
assert.equal(new Set([...components, ...blocks].map(x => x.slug)).size, 1264 + originals.length)
const previews = read("app/previews.ts")
for (const {slug} of components) assert(previews.includes('"' + slug + '": lazy('), slug)
for (const block of blocks) assert(block.variants.length, block.slug)
console.log(names.size, "registry entries,", resources.length, "resources,", components.length, "components and", blocks.length, "blocks verified")

const shadcn = json("content/shadcn.json")
const ace = json("content/aceternity.json")
const shadcnMap = read("app/shadcn.ts")
assert.equal(shadcn.length, 66)
assert.equal(ace.length, 114)
assert.equal(new Set([...components,...blocks,...shadcn,...ace].map(x=>x.slug)).size, 1444 + originals.length)
for (const entry of shadcn) {
  assert(shadcnMap.includes('"'+entry.key+'": lazy('), entry.slug)
  assert.equal(new URL(entry.url).hostname, "ui.shadcn.com")
}
for (const entry of ace) {
  assert.equal(new URL(entry.url).hostname,"ui.aceternity.com")
  assert.equal(new URL(entry.thumbnail).hostname,"assets.aceternity.com")
  assert(!entry.key || /^[a-z0-9-]+$/.test(entry.key))
}
assert(read("licenses/shadcn.md").includes("MIT License"))
console.log("66 shadcn previews and 114 Aceternity references verified")

const codeExamples = [...components, ...blocks, ...shadcn, {slug:"aurora"}, {slug:"studio-pass"}]
for (const {slug} of codeExamples) assert(statSync("public/examples/" + slug + ".txt").size, slug)
console.log("Verified", codeExamples.length, "local code examples")

const extensions = json("content/extensions.json")
const integration = json("content/integration-audit.json")
const lazyImports = read("app/extensions.ts")
const slugs = new Set([...codeExamples, ...ace].map(x=>x.slug))
for(const {slug,description} of extensions){
  assert(!slugs.has(slug), slug)
  slugs.add(slug)
  assert(description && lazyImports.includes(JSON.stringify(slug)),slug)
  const manifest = json("public/examples/"+slug+".json")
  assert(manifest.entry && manifest.pages.length,slug)
  for(const page of manifest.pages) assert.equal(read("public"+page.url),read(page.path))
}
const targets = new Set(integration.flatMap(row=>[row.target,...(row.relatedWorkflows??[])]))
for(const {slug} of extensions) assert(targets.has(slug),slug)
console.log("Verified",extensions.length,"additional previews and their source files")

// Match the binding shown in Guide to the actual preview entry point.
const blockImports = read("app/block-imports.ts")
const blockSlugs = new Set(blocks.map(b=>b.slug))
const checkedFiles = new Set()
for(const {slug} of [...codeExamples,...extensions]){
  const {entry, pages, dependencies} = json("public/examples/"+slug+".json")
  const main = pages[0].path
  const binding = entry==="default" ? /export default\b/ : new RegExp("export (?:function|const) "+entry+"\\b")
  assert(binding.test(read(main)),slug+" guide export "+entry)
  if(blockSlugs.has(slug)){
    assert.equal(main,"components/blocks/examples/"+slug+".tsx")
    assert(blockImports.includes(JSON.stringify(slug)+": lazy("),slug)
  }
  assert(!dependencies.includes('resizable-v4'),"unresolved npm alias in "+slug)
  for(const {path,url} of pages){
    if(checkedFiles.has(url))continue
    assert.equal(read("public"+url),read(path),path)
    checkedFiles.add(url)
  }
}
console.log("Verified",codeExamples.length+extensions.length,"guide imports and",checkedFiles.size,"downloadable source files")
