import fs from "node:fs"
import path from "node:path"
import {fileURLToPath} from "node:url"
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..")
const read=p=>JSON.parse(fs.readFileSync(path.join(root,p),"utf8"))
const registry=read("registry.json"), manifest=read("package.json"), ids=new Set()
if(registry.schemaVersion!==1||registry.package.name!==manifest.name||registry.package.version!==manifest.version)throw Error("Registry header mismatch")
for(const e of registry.entries){
 if(ids.has(e.id))throw Error("Duplicate "+e.id)
 ids.add(e.id)
 for(const k of ["id","name","description","category","package","importPath","documentation","source","client"])if(typeof e[k]!=="string"||!e[k])throw Error(e.id+" missing "+k)
 for(const k of ["tags","exports","props","variants","examples","dependencies","styles","assets","related"])if(!Array.isArray(e[k]))throw Error(e.id+" invalid "+k)
 const sub=e.importPath.replace(manifest.name+"/","")
 if(!manifest.exports["./"+sub]||!fs.existsSync(path.join(root,e.source)))throw Error("Invalid source or export "+e.id)
 if(!fs.existsSync(path.join(root,e.provenance.notice)))throw Error("Missing notice "+e.id)
 for(const name of e.exports)if(!fs.readFileSync(path.join(root,"dist",(e.source.startsWith("src/")?e.source.slice(4).replace(/\.tsx?$/,""):path.basename(e.source,".tsx"))+".d.ts"),"utf8").includes(name))throw Error("Missing declaration "+name)
}
for(const e of registry.entries)for(const id of e.related)if(!ids.has(id))throw Error("Broken relation "+id)
console.log("Registry schema and export checks passed for",ids.size,"entries")
