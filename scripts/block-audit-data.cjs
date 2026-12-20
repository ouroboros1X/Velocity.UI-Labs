const fs = require("node:fs")
const path = require("node:path")
const Module = require("node:module")
const ts = require("typescript")
const file = path.resolve("app/catalog.ts")
const compiled = ts.transpileModule(fs.readFileSync(file,"utf8"), {
  compilerOptions: {module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}
}).outputText
const mod = new Module(file, module)
mod.filename=file
mod.paths=Module._nodeModulePaths(path.dirname(file))
const original=mod.require.bind(mod)
mod.require=id=>original(id.startsWith("@/") ? path.resolve(id.slice(2)) : id)
mod._compile(compiled,file)
module.exports=mod.exports
