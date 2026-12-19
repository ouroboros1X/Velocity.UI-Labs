import fs from "node:fs"
import path from "node:path"
import ts from "typescript"
import {createRequire} from "node:module"
const read=p=>fs.readFileSync(p,"utf8"), json=p=>JSON.parse(read(p))
const index=json("content/docs/index.json"), catalog={}
const require=createRequire(import.meta.url)
new Function("exports","require",ts.transpile(read("app/catalog.ts"),{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020,esModuleInterop:true}))(catalog,id=>require(id.replace("@/",process.cwd()+"/")))
const errors=[], rows=[], virtual=new Map(), ids=new Set()
for(const family of catalog.catalog){
 const file="content/docs/"+family.slug+".json"
 if(!fs.existsSync(file)){errors.push("Missing family "+family.slug);continue}
 const doc=json(file)
 if(doc.id!==family.slug||doc.block!==!!family.block)errors.push("Family mapping "+family.slug)
 for(const item of family.examples){
  const v=doc.variants.find(x=>x.id===item.slug)
  if(!v){errors.push("Missing example "+item.slug);continue}
  if(ids.has(v.id)||v.route!==catalog.hrefFor(item.slug))errors.push("Invalid ID or route "+v.id)
  ids.add(v.id)
  for(const f of v.files)if(!fs.existsSync(f.path)||!fs.existsSync("public"+f.url))errors.push("Broken file "+f.path)
  if(v.usage)virtual.set(path.resolve("__doccheck_"+v.id+".tsx"),v.usage)
  rows.push({id:v.id,family:family.slug,type:family.block?"block":"component",status:v.external?"External source unavailable":"Source-backed draft",review:"Behavior and content review required"})
 }
}
for(const x of index)if(!catalog.catalog.some(f=>f.slug===x.id))errors.push("Unknown index ID "+x.id)
const guideSource=read("app/docs/guides.ts")
const guideIds=new Set([...guideSource.matchAll(/\{id:"([^"]+)"/g)].map(m=>m[1]))
function checkLinks(dir){
 for(const entry of fs.readdirSync(dir,{withFileTypes:true})){
  const file=path.join(dir,entry.name)
  if(entry.isDirectory()){checkLinks(file);continue}
  if(!file.endsWith(".tsx"))continue
  for(const [,target] of read(file).matchAll(/href="\/docs\/([^"#]+)"/g)){
   const valid=target.startsWith("guide/")?guideIds.has(target.slice(6)):ids.has(target)
   if(!valid)errors.push("Invalid documentation link "+target+" in "+file)
  }
 }
}
checkLinks("app/docs")
const report={components:catalog.catalog.filter(x=>!x.block).length,blocks:catalog.catalog.filter(x=>x.block).length,complete:0,sourceBacked:rows.filter(x=>x.status==="Source-backed draft").length,external:rows.filter(x=>x.status==="External source unavailable").length,usageTypeChecked:process.argv.includes("--examples"),brokenMappings:errors,entries:rows}
if(process.argv.includes("--examples")){
 const config=ts.readConfigFile("tsconfig.json",ts.sys.readFile)
 const options=ts.parseJsonConfigFileContent(config.config,ts.sys,process.cwd()).options
 const host=ts.createCompilerHost(options), get=host.getSourceFile.bind(host), exists=host.fileExists.bind(host)
 host.fileExists=f=>virtual.has(path.resolve(f))||exists(f)
 host.getSourceFile=(f,lang,...rest)=>virtual.has(path.resolve(f))?ts.createSourceFile(f,virtual.get(path.resolve(f)),lang,true,ts.ScriptKind.TSX):get(f,lang,...rest)
 const program=ts.createProgram([...virtual.keys()],options,host)
 for(const d of ts.getPreEmitDiagnostics(program)){
  if(d.file&&virtual.has(path.resolve(d.file.fileName)))errors.push(path.basename(d.file.fileName)+": "+ts.flattenDiagnosticMessageText(d.messageText," "))
 }
}
fs.writeFileSync("content/docs-coverage.json",JSON.stringify(report,null,2)+"\n")
console.log({components:report.components,blocks:report.blocks,sourceBacked:report.sourceBacked,external:report.external,errors:errors.length},errors.slice(0,20))
if(errors.length)process.exitCode=1
