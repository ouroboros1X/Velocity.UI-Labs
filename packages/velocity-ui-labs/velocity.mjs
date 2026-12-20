#!/usr/bin/env node
import { readFileSync, existsSync, lstatSync, mkdirSync, writeFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { spawnSync } from "node:child_process"

const { entries, package: pkg } = JSON.parse(readFileSync(new URL("./registry.json", import.meta.url)))
const [command, ...terms] = process.argv.slice(2)
const query = terms.join(" ").toLowerCase()
const item = entries.find(e => e.importPath === pkg.name + "/" + query) ?? entries.find(e => e.id === query || e.importPath === pkg.name + "/" + query || (e.kind === "block" && "blocks/" + e.id === query))
const show = e => console.log(e.importPath.slice(pkg.name.length + 1), "—", e.name, "\n ", e.importPath, "→", e.exports.join(", "))
const resourceDir = fileURLToPath(new URL("./block-resources/", import.meta.url))
const blockIds = existsSync(path.join(resourceDir, "index.json")) ? JSON.parse(readFileSync(path.join(resourceDir, "index.json"), "utf8")) : []
const blockId = query.replace(/^blocks\//, "").replace(/^@velocityui\//, "")
function installBlock(id) {
  const resource = JSON.parse(readFileSync(path.join(resourceDir, id + ".json"), "utf8"))
  const root = process.cwd()
  const writes = []
  for (const file of resource.files) {
    const rel = file.target || file.path
    if (!rel || path.isAbsolute(rel) || rel.split(/[\\/]/).some(p => p === ".." || p === "." || !p)) throw Error("Unsafe target " + rel)
    const target = path.resolve(root, rel)
    if (!target.startsWith(root + path.sep)) throw Error("Unsafe target " + rel)
    let current = root
    for (const part of rel.split("/")) {
      current = path.join(current, part)
      if (existsSync(current) && lstatSync(current).isSymbolicLink()) throw Error("Symlink target " + rel)
    }
    if (existsSync(target)) {
      if (readFileSync(target, "utf8") !== file.content) throw Error("Refusing to overwrite " + rel)
    } else writes.push({ target, content: file.content })
  }
  if (resource.dependencies?.length) {
    const env = { ...process.env }
    delete env.npm_config_allow_scripts
    const result = spawnSync("npm", ["install", "--ignore-scripts", ...resource.dependencies], { env, stdio: "inherit", shell: process.platform === "win32" })
    if (result.error) throw result.error
    if (result.status !== 0) throw Error("Dependency installation failed")
  }
  for (const { target, content } of writes) {
    mkdirSync(path.dirname(target), { recursive: true })
    writeFileSync(target, content, { flag: "wx" })
  }
  console.log("Installed Velocity UI block", id, "(" + writes.length + " files)")
}
if ((command === "add" || command === "info") && blockIds.includes(blockId)) {
  if (command === "add") {
    try { installBlock(blockId) } catch (error) { console.error(error.message); process.exitCode = 1 }
  } else {
    const block = JSON.parse(readFileSync(path.join(resourceDir, blockId + ".json"), "utf8"))
    console.log(block.title, "—", block.description)
  }
} else if (command === "search") {
  const matches = entries.filter(e => [e.id, e.name, e.category, ...e.tags].join(" ").toLowerCase().includes(query))
  matches.forEach(show)
  const blocks = blockIds.map(id => JSON.parse(readFileSync(path.join(resourceDir, id + ".json"), "utf8")))
    .filter(b => [b.name, b.title, b.description].join(" ").toLowerCase().includes(query))
  blocks.forEach(b => console.log("blocks/" + b.name, "—", b.title))
  console.log(matches.length + blocks.length, "matches")
} else if (command === "info" || command === "add") {
  if (!item) {
    console.error("Unknown Velocity UI ID. Use velocity-ui search <keyword>.")
    process.exitCode = 1
  } else {
    if (command === "add") {
      // npx passes an exec-only allow-list that npm install rejects.
      const env = { ...process.env }
      delete env.npm_config_allow_scripts
      const result = spawnSync("npm", ["install", "--ignore-scripts", pkg.name + "@" + pkg.version], { env, stdio: "inherit", shell: process.platform === "win32" })
      if (result.error) throw result.error
      if (result.status !== 0) process.exit(result.status ?? 1)
    }
    show(item)
    console.log(item.description)
  }
} else {
  console.log("Velocity UI " + pkg.version + "\nvelocity-ui search <keyword> | info <id> | add <id>\nAdd installs block source files or the shared React package into your project.")
  if (command && command !== "--help") process.exitCode = 1
}
