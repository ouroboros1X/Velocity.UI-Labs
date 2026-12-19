import { cpSync, mkdirSync, writeFileSync } from "node:fs"
import { pkgRegistry, allEntries } from "./workspace.js"

mkdirSync("snapshot", { recursive: true })
const { schemaVersion, package: pkg } = pkgRegistry
writeFileSync("snapshot/registry.json", JSON.stringify({ pkgRegistry: { schemaVersion, package: pkg }, allEntries }))
for (const file of ["licenses", "LICENSE.md"]) cpSync("../velocity-ui-labs/" + file, file, { recursive: true })
