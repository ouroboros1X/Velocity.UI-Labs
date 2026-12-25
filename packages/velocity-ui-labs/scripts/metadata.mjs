import fs from "node:fs"
import path from "node:path"
import {fileURLToPath} from "node:url"
import ts from "typescript"
import {provenance} from "../../../scripts/check-provenance.mjs"
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"../../..")
const pkg=path.join(root,"packages/velocity-ui-labs"), read=p=>fs.readFileSync(p,"utf8"), json=p=>JSON.parse(read(p))
const write=(p,v)=>fs.writeFileSync(p,JSON.stringify(v,null,2)+"\n")
const entries=json(path.join(pkg,"entries.json")), index=json(path.join(root,"content/docs/index.json"))
const manifest=json(path.join(pkg,"package.json")), byId=new Map(entries.map(e=>[e.id,e]))
const graphDependencies=json(path.join(pkg,"graph-dependencies.json"))
const packageEntries=[], inventory=[]
const legacy=/spectrum\s?ui|spectrumhq|aceternity|heroui|shadcn/gi
const scanCache=new Map()
function scan(file){
 if(scanCache.has(file))return scanCache.get(file)
 const text=read(path.join(root,file)), matches=[...new Set((text.match(legacy)||[]).map(x=>x.toLowerCase()))]
 const urls=[...new Set((text.match(/https?:\/\/[^\s"'\x60<>\)]+/g)||[]).filter(x=>x.length<300))].slice(0,40)
 const tree=ts.createSourceFile(file,text,ts.ScriptTarget.Latest,true,file.endsWith("tsx")?ts.ScriptKind.TSX:ts.ScriptKind.TS)
 const imports=tree.statements.filter(ts.isImportDeclaration).map(n=>n.moduleSpecifier.text)
 const result={legacyMatches:matches,urls,imports,upstream:provenance(file),notice:text.split("\n").slice(0,5).find(l=>/adapted from|copyright|license/i.test(l))??null}
 scanCache.set(file,result);return result
}
for(const family of index){
 const doc=json(path.join(root,"content/docs",family.id+".json"))
 for(const v of doc.variants){
  const selected=byId.get(v.id), sources=v.files.map(f=>({path:f.path,...scan(f.path)}))
  inventory.push({id:v.id,family:family.id,name:doc.name,kind:doc.block?"block":"component",category:doc.category,
   implementation:v.source,documentation:"/docs/"+v.id,referenceUrl:v.url,
   currentApi:v.interfaces.map(f=>({file:f.file,exports:f.exports.map(e=>({name:e.name,signature:e.signature}))})),
   targetApi:selected?{import:"velocity-ui-labs/"+(selected.publicPath??selected.path),exports:selected.exports}:null,
   provenance:selected?(selected.replacement?"Independent replacement":selected.original?"Original implementation":selected.license==="Apache-2.0"?provenance(selected.source)+" verified":"Attributed shadcn/ui adaptation"):v.external?"External reference only":"See per-file upstream matches",
   license:selected?(selected.license??"MIT"):"Review root license and per-file notices before redistribution",
   dependencies:v.dependencies,sourceReview:sources,
   brandingChanges:selected?"Preserve attribution; package examples use neutral labels":"Review visible text, assets and links",
   packaging:selected?"Local candidate":"Excluded pending source and license review",
   documentationStatus:selected?"Package usage available":v.external?"External reference only":"Source-backed draft",
   verification:selected?"Package build pending consumer validation":"Not package verified"})
 }
}

function originalApi(names){
 const file=path.join(pkg,"original/fields.tsx")
 const tree=ts.createSourceFile(file,read(file),ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX)
 return names.map(name=>{
  const declaration=tree.statements.find(n=>ts.isInterfaceDeclaration(n)&&n.name.text===name+"Props")
  if(!declaration)throw Error("Missing original props for "+name)
  const fields=declaration.members.filter(ts.isPropertySignature).map(p=>({
   name:p.name.getText(tree),type:p.type?.getText(tree)??"unknown",required:!p.questionToken,default:"See component signature"
  }))
  const component=tree.statements.find(n=>ts.isFunctionDeclaration(n)&&n.name?.text===name)
  return {name,signature:declaration.getText(tree)+"\n"+read(file).slice(component.getStart(tree),component.body.getStart(tree)).trim(),fields}
 })
}

for(const e of entries){
 const family=index.find(f=>f.variants.some(v=>v.id===e.id))
 if(!family)throw Error("Unknown registry ID "+e.id)
 const doc=json(path.join(root,"content/docs",family.id+".json")), v=doc.variants.find(x=>x.id===e.id)
 const file=e.source??"components/shadcn/"+e.path+".tsx"

 const source=scan(file)
 const localSources=[file,...source.imports.filter(x=>x.startsWith("@/components/shadcn/")).map(x=>"components/shadcn/"+x.split("/").pop()+".tsx")]
 const dependencySet=new Set(["react","react-dom"])
 for(const spec of graphDependencies[e.id]??[]){
  const parts=spec.split("/")
  dependencySet.add(spec.startsWith("@")?parts.slice(0,2).join("/"):parts[0])
 }
 for(const f of localSources)for(const id of scan(f).imports){
  if(id.startsWith("@/lib/utils")){dependencySet.add("clsx");dependencySet.add("tailwind-merge")}
  else if(!id.startsWith("@/")&&!id.startsWith("."))dependencySet.add(id.split("/")[0])
 }
 const variants=[]
 const tree=ts.createSourceFile(file,read(path.join(root,file)),ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX)
 function findVariants(n){
  if(ts.isPropertyAssignment(n)&&n.name.getText(tree)==="variants"&&ts.isObjectLiteralExpression(n.initializer)){
   for(const p of n.initializer.properties)if(ts.isPropertyAssignment(p)&&ts.isObjectLiteralExpression(p.initializer))
    variants.push(p.name.getText(tree)+": "+p.initializer.properties.map(x=>x.name?.getText(tree)).filter(Boolean).join(", "))
  }
  ts.forEachChild(n,findVariants)
 }
 findVariants(tree)
 for(const n of tree.statements)if(ts.isTypeAliasDeclaration(n)&&n.name.text.endsWith("Variant")&&ts.isUnionTypeNode(n.type))
  variants.push(n.type.types.map(t=>t.getText(tree)).join(", "))
 const names=[...e.exports.filter(n=>new RegExp("\\b"+n+"\\b").test(e.usage))]
 if(e.path==="dialog")names.push("Button")
 const usage='"use client"\n\nimport { '+names.join(", ")+' } from "velocity-ui-labs"\n\nexport default function Example() {\n  return ('+e.usage+')\n}'
 const docFile=path.join(pkg,"docs/entries",e.id+".json")
 if(!fs.existsSync(docFile))throw Error("Missing authored package documentation: "+e.id)
 const authored=json(docFile)
 if(authored.id!==e.id||!authored.usage||!authored.description||!Array.isArray(authored.props)||!Array.isArray(authored.guidance))throw Error("Invalid package documentation: "+e.id)
 packageEntries.push({id:e.id,name:doc.name,kind:e.kind??"component",description:authored.description,category:doc.category,
  tags:[doc.category.toLowerCase()],package:"velocity-ui-labs",importPath:"velocity-ui-labs/"+(e.publicPath??e.path),exports:e.exports,
  documentation:"/docs/"+e.id,source:e.original?"src/original/"+(e.originalFile??"fields")+".tsx":e.graph?"src/upstream/"+e.source:"src/"+e.path+".tsx",props:authored.props,
  variants:authored.variants??variants,examples:[{usage:authored.usage}],guidance:authored.guidance,dependencies:[...dependencySet].sort(),
  styles:["velocity-ui-labs/styles.css","Tailwind CSS 4"],assets:[],client:/["']use client["']/.test(read(path.join(root,file)))?"client directive":"No client directive in source",
  related:entries.filter(x=>x.id!==e.id&&doc.category===index.find(f=>f.id===x.id)?.category).map(x=>x.id),
  provenance:{source:file,notice:e.license==="Apache-2.0"?"licenses/NOTICE.txt":"licenses/shadcn.md",license:e.license??"MIT",status:e.replacement?"Independent replacement":e.original?"Original implementation":e.license==="Apache-2.0"?source.upstream:"Attributed adaptation"}})
}
const registry={schemaVersion:1,package:{name:"velocity-ui-labs",version:manifest.version,status:"release"},entries:packageEntries}
if(new Set(packageEntries.map(e=>e.id)).size!==entries.length)throw Error("Duplicate ID")
for(const e of packageEntries){
 if(!manifest.exports["./"+e.importPath.replace("velocity-ui-labs/","")])throw Error("Missing export "+e.id)
 for(const id of e.related)if(!byId.has(id))throw Error("Invalid relation "+id)
}
write(path.join(pkg,"registry.json"),registry)
write(path.join(root,"app/docs/velocity-imports.json"),Object.fromEntries(packageEntries.map(e=>[e.id,{path:e.importPath,symbol:e.exports[0]}])))
const imports=entries.map(e=>"import { "+e.exports.filter(n=>new RegExp("\\b"+n+"\\b").test(e.usage)).join(", ")+" } from \"../../packages/velocity-ui-labs/dist/"+e.path+".js\"").join("\n")
fs.writeFileSync(path.join(root,"app/docs/packed-examples.tsx"),'"use client"\nimport type {ReactNode} from "react"\n'+imports+'\nexport const packedExamples:Record<string,()=>ReactNode>={\n'+entries.map(e=>JSON.stringify(e.id)+':()=>('+e.usage+')').join(",\n")+'\n}\n')
write(path.join(root,"content/package-migration.json"),{schemaVersion:1,scope:"Current catalog; provenance and branding signals require review",entries:inventory})
console.log("Metadata:",packageEntries.length,"package entries;",inventory.length,"catalog examples inventoried")
