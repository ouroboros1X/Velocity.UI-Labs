import fs from "node:fs"
import path from "node:path"
import ts from "typescript"
import { compile } from "@tailwindcss/node"
const text = (file) => fs.readFileSync(file, "utf8")
const write = (file, value) => {
  if (!fs.existsSync(file) || text(file) !== value) fs.writeFileSync(file, value)
}
const packages = JSON.parse(text("package.json")).dependencies
const additions = JSON.parse(text("content/extensions.json"))
export async function buildLibrary(examples, entries) {
  const kit = "components/velocity/kit/"
  const imports = []
  for (const x of additions) {
    const file = kit + x.slug.slice(3)
    if (examples.has(x.slug)) throw Error("Duplicate " + x.slug)
    examples.set(x.slug, file)
    imports.push(JSON.stringify(x.slug) + ':lazy(()=>import("@/' + file + '"))')
  }
  write(
    "app/extensions.ts",
    '// Generated from content/extensions.json by build-library.mjs\nimport {lazy,type ComponentType} from "react"\nexport const extensions:Record<string,ComponentType<{title?:string;initialColor?:string;initialValue?:number}>>={\n' +
      imports.join(",\n") +
      "\n}\n",
  )
  // Keep HeroUI's Tailwind theme out of the gallery and legacy examples.
  const compiler = await compile('@import "@heroui/styles";', { base: process.cwd(), onDependency: () => {} })
  write(
    "public/examples/heroui.css",
    "/* HeroUI 3.2.9 · Apache-2.0 · see /examples/heroui-license.txt */\n" + compiler.build([]),
  )
  write("public/examples/heroui-license.txt", text("licenses/heroui.txt"))
  const seen = new Map()
  function readModule(file) {
    if (seen.has(file)) return seen.get(file)
    const code = text(file),
      deps = [],
      imports = [],
      props = []
    const info = { code, deps, imports, props }
    seen.set(file, info)
    if (file.endsWith(".css")) return info
    const tree = ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true)
    for (const node of tree.statements) {
      if ((ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) && node.moduleSpecifier) {
        const id = node.moduleSpecifier.text
        if (id.startsWith("@/") || id.startsWith(".")) {
          const base = id.startsWith("@/") ? id.slice(2) : path.join(path.dirname(file), id)
          const sub = [base, base + ".ts", base + ".tsx", base + "/index.ts", base + "/index.tsx"].find(
            (p) => fs.existsSync(p) && fs.statSync(p).isFile(),
          )
          if (sub && !sub.startsWith("..")) imports.push(sub)
        } else if (!node.importClause?.isTypeOnly)
          deps.push(
            id
              .split("/")
              .slice(0, id.startsWith("@") ? 2 : 1)
              .join("/"),
          )
      }
      if (ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node)) {
        const name = node.name.text
        if (name.endsWith("Props")) props.push(node.getText(tree))
      }
    }
    return info
  }
  for (const [slug, file] of examples) {
    const main = file + ".tsx"
    const paths = new Set(),
      deps = new Set()
    function collect(f) {
      if (paths.has(f)) return
      paths.add(f)
      const mod = readModule(f)
      mod.deps.forEach((d) => deps.add(d))
      mod.imports.forEach(collect)
    }
    collect(main)
    const pages = [...paths].map((p) => {
      const mod = readModule(p)
      const loc = "examples/files/" + p + ".txt"
      fs.mkdirSync(path.dirname("public/" + loc), { recursive: true })
      write("public/" + loc, mod.code)
      return { path: p, url: "/" + loc, props: mod.props }
    })
    const entry = entries.get(slug) ?? "default"
    const hero = deps.has("@heroui/react")
    if (hero) deps.add("@heroui/styles")
    const info = {
      pages,
      entry,
      dependencies: [...deps]
        .filter((s) => !["react", "react-dom"].includes(s))
        .sort()
        .map((id) => (packages[id]?.startsWith("npm:") ? id + "@" + packages[id] : id)),
    }
    write("public/examples/" + slug + ".json", JSON.stringify(info))
  }
}
