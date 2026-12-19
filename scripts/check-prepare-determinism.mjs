import fs from "node:fs"
import path from "node:path"
import {createHash} from "node:crypto"
import {execFileSync} from "node:child_process"

const targets = [
  "packages/velocity-ui-labs/src", "packages/velocity-ui-labs/dist",
  "packages/velocity-ui-labs/registry.json", "packages/velocity-ui-labs/package.json",
  "packages/velocity-ui-labs/generated-source-hashes.json",
  "packages/velocity-ui-labs/generated-dist-hashes.json",
  "content/package-migration.json", "content/docs", "app/docs/packed-examples.tsx"
]
function snapshot() {
  const hashes = {}
  function visit(file) {
    if (!fs.existsSync(file)) return
    if (fs.statSync(file).isDirectory()) {
      for (const child of fs.readdirSync(file).sort()) visit(path.join(file, child))
    } else hashes[file] = createHash("sha256").update(fs.readFileSync(file)).digest("hex")
  }
  for (const target of targets) visit(target)
  return hashes
}
function prepare() { execFileSync("npm", ["run", "package:prepare"], {stdio:"inherit"}) }
prepare()
const first = snapshot()
prepare()
const second = snapshot()
const changed = [...new Set([...Object.keys(first), ...Object.keys(second)])].filter(file => first[file] !== second[file])
if (changed.length) throw Error("Non-deterministic output: " + changed.slice(0, 30).join(", "))
console.log("Deterministic preparation verified for", Object.keys(second).length, "files")
