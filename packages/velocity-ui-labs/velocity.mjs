#!/usr/bin/env node
import { readFileSync } from "node:fs"
import { spawnSync } from "node:child_process"

const { entries, package: pkg } = JSON.parse(readFileSync(new URL("./registry.json", import.meta.url)))
const [command, ...terms] = process.argv.slice(2)
const query = terms.join(" ").toLowerCase()
const item = entries.find(e => e.importPath === pkg.name + "/" + query) ?? entries.find(e => e.id === query)
const show = e => console.log(e.importPath.slice(pkg.name.length + 1), "—", e.name, "\n ", e.importPath, "→", e.exports.join(", "))
if (command === "search") {
  const matches = entries.filter(e => [e.id, e.name, e.category, ...e.tags].join(" ").toLowerCase().includes(query))
  matches.forEach(show)
  console.log(matches.length, "matches")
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
  console.log("Velocity UI " + pkg.version + "\nvelocity-ui search <keyword> | info <id> | add <id>\nAdd installs the shared React package into your project.")
  if (command && command !== "--help") process.exitCode = 1
}
