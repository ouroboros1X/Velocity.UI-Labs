import fs from "node:fs"
import path from "node:path"
import {fileURLToPath} from "node:url"
import {execFileSync} from "node:child_process"
import ts from "typescript"
import {createHash} from "node:crypto"
import {emitUpstreamGraph} from "./upstream-graph.mjs"
import {blob,provenance,upstreamPath} from "../../../scripts/check-provenance.mjs"
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"../../..")
const pkg=path.join(root,"packages/velocity-ui-labs")
const read=p=>fs.readFileSync(p,"utf8")
const digest=p=>createHash("sha256").update(fs.readFileSync(p)).digest("hex")
const ownership=path.join(pkg,"generated-source-hashes.json")
const previous=JSON.parse(read(ownership)), written=new Set()
const track=p=>{if(p.startsWith(path.join(pkg,"src")+path.sep))written.add(path.relative(pkg,p))}
const ensureOwned=p=>{
 const rel=path.relative(pkg,p)
 if(p.startsWith(path.join(pkg,"src")+path.sep)&&fs.existsSync(p)&&!Object.hasOwn(previous,rel))
  throw Error("Refusing to overwrite unowned source "+rel)
}
const write=(p,s)=>{ensureOwned(p);fs.writeFileSync(p,s);track(p)}
if(!process.argv.includes("--check"))for(const [file,hash] of Object.entries(previous)){
 const target=path.resolve(pkg,file)
 if(!target.startsWith(path.join(pkg,"src")+path.sep))throw Error("Invalid generated path "+file)
 if(fs.existsSync(target)&&digest(target)!==hash)throw Error("Generated source was edited: "+file+". Preserve your changes in the authoritative source before preparing.")
}
const entries=JSON.parse(read(path.join(pkg,"entries.json")))
const ids=new Set(), paths=new Set(), publicPaths=new Set(), namesSeen=new Set()
for(const entry of entries){
 if(!/^[a-z0-9][a-z0-9-]*$/.test(entry.id)||ids.has(entry.id))throw Error("Invalid or duplicate ID "+entry.id)
 if(!/^[a-z0-9][a-z0-9-]*$/.test(entry.path)||paths.has(entry.path))throw Error("Invalid or duplicate path "+entry.path)
 const publicPath=entry.publicPath??entry.path
 if(!/^[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(publicPath)||publicPaths.has(publicPath)||["blocks","utils","widgets-3d","styles.css","registry.json"].includes(publicPath))throw Error("Invalid public path "+publicPath)
 if(!Array.isArray(entry.exports)||!entry.exports.length||!entry.usage||!entry.purpose||!entry.limits||!entry.customization)throw Error("Incomplete entry "+entry.id)
 for(const name of entry.exports){
  if(!/^[A-Za-z_$][\w$]*$/.test(name)||namesSeen.has(name))throw Error("Invalid or duplicate export "+name)
  namesSeen.add(name)
 }
 ids.add(entry.id);paths.add(entry.path);publicPaths.add(publicPath)
}
if(!process.argv.includes("--check")){
 fs.mkdirSync(path.join(pkg,"src/original"),{recursive:true})
 for(const file of new Set(entries.filter(e=>e.original).map(e=>e.originalFile??"fields"))){
  if(!/^[a-z0-9-]+$/.test(file))throw Error("Invalid original file "+file)
  ensureOwned(path.join(pkg,"src/original",file+".tsx"))
  const original=read(path.join(pkg,"original",file+".tsx"))
  fs.writeFileSync(path.join(pkg,"src/original",file+".tsx"),original.replaceAll('"../src/','"../'))
  track(path.join(pkg,"src/original",file+".tsx"))
 }
}
const support=[
 ["types.ts","pricing-types.ts"],["reveal.ts","pricing-reveal.ts"],["price-figure.tsx","pricing-price-figure.tsx"]
]
function rewritePricing(source){
 return source.replace(/(["'])\.\/(types|reveal|price-figure)\1/g,(_,q,name)=>'"./pricing-'+name+'.js"')
}
const check=process.argv.includes("--check")
if(!check)for(const file of emitUpstreamGraph(root,pkg,entries,write))track(file)
const seen=new Set(), exports=new Set()
for(const entry of entries){
 if(entry.source?.startsWith("components/spectrumui/blocks/"))throw Error("Legacy block source "+entry.id)
 if(seen.has(entry.path))throw Error("Duplicate path "+entry.path)
 seen.add(entry.path)
 if(entry.original){
  if(!check)write(path.join(pkg,"src",entry.path+".tsx"),'export { '+entry.exports.join(", ")+' } from "./original/'+(entry.originalFile??"fields")+'.js"\n'+
    (entry.typeExports?.length?'export type { '+entry.typeExports.join(", ")+' } from "./original/'+(entry.originalFile??"fields")+'.js"\n':!entry.originalFile?'export type { '+entry.exports[0]+'Props } from "./original/fields.js"\n':""))
  continue
 }
 const relative=entry.source??"components/shadcn/"+entry.path+".tsx"
 const file=path.join(root,relative), source=read(file)
 if(entry.license==="Apache-2.0"){
  const snapshot=JSON.parse(read(path.join(root,"content/upstream-source-snapshot.json")))
  const review=JSON.parse(read(path.join(pkg,"reviewed-modifications.json")))[relative]
  const reviewed=review && review.upstreamBlob===snapshot.files[upstreamPath(relative)] && review.localBlob===blob(file)
  if((provenance(relative)!=="Exact upstream blob"&&!reviewed)||blob("LICENSE")!==snapshot.licenseBlob)throw Error("Unreviewed upstream change "+relative)
 }else {
  const reviewed=JSON.parse(read(path.join(pkg,"shadcn-provenance.json")))[relative]
  if(!reviewed||digest(file)!==reviewed.localSha256)throw Error("Unreviewed shadcn source "+relative)
 }
 const tree=ts.createSourceFile(file,source,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX)
 const names=new Set(tree.statements.flatMap(n=>{
  if(ts.isExportDeclaration(n)&&n.exportClause&&ts.isNamedExports(n.exportClause))return n.exportClause.elements.map(e=>e.name.text)
  if(!n.modifiers?.some(m=>m.kind===ts.SyntaxKind.ExportKeyword))return []
  if(ts.isVariableStatement(n))return n.declarationList.declarations.map(d=>d.name.getText(tree))
  return n.name?[n.name.getText(tree)]:[]
 }))
 for(const name of entry.exports){
  if(!names.has(name)||exports.has(name))throw Error("Invalid or duplicate export "+name)
  exports.add(name)
 }
 if(!check&&entry.graph){
  write(path.join(pkg,"src",entry.path+".tsx"),(entry.defaultExport ? "export { default as "+entry.exports[0]+" }" : (entry.license==="MIT"||entry.namedOnly) ? "export { "+entry.exports.join(", ")+" }" : "export *")+' from "./upstream/'+relative.replace(/\.tsx?$/,".js")+'"\n')
  continue
 }
 if(!check){
  let rewritten=source.replace(/(["'])@\/lib\/utils\1/g,'"./utils.js"').replace(/"@\/components\/shadcn\/([\w-]+)"/g,(_,n)=>{
   if(!entries.some(x=>x.path===n))throw Error("Unpublished dependency "+n)
   return '"./'+n+'.js"'
  })
  if(rewritten.includes('"@/'))throw Error("Unresolved alias "+file)
  if(entry.publicPath?.startsWith("blocks/")&&relative.includes("/blocks/pricing/"))rewritten=rewritePricing(rewritten)
  if(entry.license==="Apache-2.0")rewritten="// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.\n"+rewritten
  write(path.join(pkg,"src",entry.path+".tsx"),entry.graph ? 'export * from "./upstream/'+relative.replace(/\.tsx?$/,".js")+'"\n' : rewritten)
 }
}
if(check){console.log("Validated",entries.length,"attributed exports");process.exit(0)}
for(const [file,target] of support){
 const relative="components/velocity/library/blocks/pricing/"+file
 if(provenance(relative)!=="Exact upstream blob")throw Error("Unreviewed support file "+relative)
 const source=read(path.join(root,relative)).replace(/(["'])@\/lib\/utils\1/g,'"./utils.js"')
 write(path.join(pkg,"src",target),"// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.\n"+rewritePricing(source))
}
const typeExport='export type * from "./pricing-types.js"\n'
write(path.join(pkg,"src/index.ts"),entries.map(e=>'export * from "./'+e.path+'.js"').join("\n")+"\n"+typeExport)
write(path.join(pkg,"src/blocks.ts"),entries.filter(e=>e.kind==="block").map(e=>'export * from "./'+e.path+'.js"').join("\n")+"\n"+typeExport)
write(path.join(pkg,"src/widgets-3d.ts"),entries.filter(e=>e.publicPath?.startsWith("widgets-3d/")).map(e=>'export * from "./'+e.path+'.js"').join("\n")+"\n")
const manifest=JSON.parse(read(path.join(pkg,"package.json")))
manifest.exports={".":{types:"./dist/index.d.ts",import:"./dist/index.js"},"./blocks":{types:"./dist/blocks.d.ts",import:"./dist/blocks.js"},"./widgets-3d":{types:"./dist/widgets-3d.d.ts",import:"./dist/widgets-3d.js"},"./utils":{types:"./dist/utils.d.ts",import:"./dist/utils.js"},...Object.fromEntries(entries.map(e=>["./"+(e.publicPath??e.path),{types:"./dist/"+e.path+".d.ts",import:"./dist/"+e.path+".js"}])),"./styles.css":"./dist/styles.css","./registry.json":"./registry.json","./registry.schema.json":"./registry.schema.json"}
write(path.join(pkg,"package.json"),JSON.stringify(manifest,null,2)+"\n")
// Remove only files recorded as generated and unchanged since the last build.
for(const file of Object.keys(previous))if(!written.has(file)){
 const target=path.join(pkg,file)
 if(fs.existsSync(target))fs.unlinkSync(target)
}
fs.writeFileSync(ownership,JSON.stringify(Object.fromEntries([...written].sort().map(file=>[file,digest(path.join(pkg,file))])),null,2)+"\n")

// Compile into a fresh owned staging directory before replacing outputs.
const dist=path.join(pkg,"dist"), distOwnership=path.join(pkg,"generated-dist-hashes.json")
const oldDist=JSON.parse(read(distOwnership))
for(const [file,hash] of Object.entries(oldDist)){
 const target=path.resolve(pkg,file)
 if(!target.startsWith(dist+path.sep))throw Error("Invalid dist ownership path "+file)
 if(fs.existsSync(target)&&digest(target)!==hash)throw Error("Generated distribution was edited: "+file)
}
const stage=fs.mkdtempSync(path.join(pkg,".build-"))
const list=(dir)=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?list(path.join(dir,e.name)):[path.join(dir,e.name)])
try {
 execFileSync(process.execPath,[path.join(root,"node_modules/typescript/bin/tsc"),"-p",path.join(pkg,"tsconfig.json"),"--outDir",stage],{stdio:"inherit"})
 fs.copyFileSync(path.join(pkg,"styles.css"),path.join(stage,"styles.css"))
 const files=list(stage), next={}
 for(const file of files){
  const rel=path.relative(stage,file), target=path.join(dist,rel), key=path.relative(pkg,target)
  if(fs.existsSync(target)&&!Object.hasOwn(oldDist,key))throw Error("Refusing to overwrite unowned distribution "+key)
  next[key]=digest(file)
 }
 for(const file of files){
  const target=path.join(dist,path.relative(stage,file))
  fs.mkdirSync(path.dirname(target),{recursive:true});fs.copyFileSync(file,target)
 }
 for(const key of Object.keys(oldDist))if(!Object.hasOwn(next,key)&&fs.existsSync(path.join(pkg,key)))fs.unlinkSync(path.join(pkg,key))
 fs.writeFileSync(distOwnership,JSON.stringify(next,null,2)+"\n")
} finally { fs.rmSync(stage,{recursive:true,force:true}) }

