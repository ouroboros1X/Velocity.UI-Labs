import fs from "node:fs"
import path from "node:path"
import ts from "typescript"
import {createHash} from "node:crypto"
import {provenance,blob,upstreamPath} from "../../../scripts/check-provenance.mjs"

export function emitUpstreamGraph(root,pkg,entries,write){
 const output=path.join(pkg,"src/upstream")
 const written=[]
 const shadcn=JSON.parse(fs.readFileSync(path.join(pkg,"shadcn-provenance.json"),"utf8"))
 const seen=new Set(), external=new Set(), edges=new Map(), imports=new Map()
 const reviewed=JSON.parse(fs.readFileSync(path.join(pkg,"reviewed-modifications.json"),"utf8"))
 const snapshot=JSON.parse(fs.readFileSync(path.join(root,"content/upstream-source-snapshot.json"),"utf8"))
 function resolve(from,spec){
  // Reuse the package's verified primitive and table implementations.
  if(from.startsWith("components/velocity/library/blocks/")){
   spec=spec.replace("@/components/velocity/primitives/","@/components/ui/")
   if(spec==="@/components/velocity/library/data-table")spec="@/components/spectrumui/data-table"
  }
  const base=spec.startsWith("@/")?spec.slice(2):spec.startsWith(".")?path.posix.normalize(path.posix.join(path.posix.dirname(from),spec)):null
  if(base===null)return null
  for(const candidate of [base,base+".ts",base+".tsx",base+"/index.ts",base+"/index.tsx"]){
   if(/\.tsx?$/.test(candidate)&&fs.existsSync(path.join(root,candidate)))return candidate
  }
  throw Error("Unsupported local dependency "+from+" -> "+spec)
 }
 function dest(file){return path.join(output,file)}
 function visit(file){
  if(seen.has(file))return
  const review=reviewed[file]
  const mit=!!shadcn[file]&&createHash("sha256").update(fs.readFileSync(path.join(root,file))).digest("hex")===shadcn[file].localSha256
  const approved=mit||provenance(file)==="Exact upstream blob"||(review&&review.upstreamBlob===snapshot.files[upstreamPath(file)]&&review.localBlob===blob(path.join(root,file)))
  if(!approved||blob(path.join(root,"LICENSE"))!==snapshot.licenseBlob)throw Error("Unverified upstream dependency "+file)
  seen.add(file)
  edges.set(file,[]); imports.set(file,[])
  let source=fs.readFileSync(path.join(root,file),"utf8")
  // Recharts 2 does not expose this internal type under NodeNext resolution.
  if(file==="components/shadcn/chart.tsx")source=source.replace('import type { ValueType as TooltipValueType } from "recharts/types/component/DefaultTooltipContent"','type TooltipValueType = number | string | Array<number | string>')
  const tree=ts.createSourceFile(file,source,ts.ScriptTarget.Latest,true,file.endsWith(".tsx")?ts.ScriptKind.TSX:ts.ScriptKind.TS)
  const edits=[]
  for(const node of tree.statements){
   const literal=(ts.isImportDeclaration(node)||ts.isExportDeclaration(node))?node.moduleSpecifier:null
   if(!literal||!ts.isStringLiteral(literal))continue
   const spec=literal.text, target=resolve(file,spec)
   if(!target){external.add(spec);imports.get(file).push(spec);continue}
   edges.get(file).push(target)
   visit(target)
   let relative=path.posix.relative(path.posix.dirname(file),target).replace(/\.tsx?$/,".js")
   if(!relative.startsWith("."))relative="./"+relative
   edits.push([literal.getStart(tree),literal.end,JSON.stringify(relative)])
  }
  for(const [start,end,value] of edits.reverse())source=source.slice(0,start)+value+source.slice(end)
  // Replace site-local demo assets with portable, original placeholder avatars.
  source=source.replace(/(['"])\/avatars\/people\/(\d+)\.jpg\1/g,(_,quote,id)=>{
   const hue=(Number(id)*37)%360
   const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="hsl('+hue+' 35% 85%)"/><circle cx="32" cy="24" r="12" fill="hsl('+hue+' 32% 42%)"/><path d="M8 64c0-16 11-25 24-25s24 9 24 25" fill="hsl('+hue+' 32% 42%)"/></svg>'
   return JSON.stringify("data:image/svg+xml,"+encodeURIComponent(svg))
  })
  if(file.endsWith("/footers/footer-kit.tsx")){
   // Replace site-specific defaults while preserving the upstream attribution.
   const parsed=ts.createSourceFile(file,source,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX)
   const replacements=[]
   for(const statement of parsed.statements)if(ts.isVariableStatement(statement)){
    for(const declaration of statement.declarationList.declarations){
     const name=declaration.name.getText(parsed)
     if(["SPECTRUM_GROUPS","SPECTRUM_LEGAL","SPECTRUM_SOCIALS","VELOCITY_GROUPS","VELOCITY_LEGAL","VELOCITY_SOCIALS"].includes(name)&&declaration.initializer)
      replacements.push([declaration.initializer.getStart(parsed),declaration.initializer.end,"[]"])
     if(["SPECTRUM","VELOCITY"].includes(name)&&declaration.initializer)
      replacements.push([declaration.initializer.getStart(parsed),declaration.initializer.end,'{ name: "Example", tagline: "", url: "", copyright: "" }'])
    }
   }
   const logo=parsed.statements.find(n=>ts.isFunctionDeclaration(n)&&["SpectrumLogo","VelocityLogo"].includes(n.name?.text))
   if(!logo)throw Error("Missing footer mark")
   if(!source.includes("/velocity-nav.svg")) replacements.push([logo.body.getStart(parsed),logo.body.end,'{ return null }'])
   for(const [start,end,value] of replacements.sort((a,b)=>b[0]-a[0]))source=source.slice(0,start)+value+source.slice(end)
   if(source.includes("/velocity-nav.svg")){
    const image=fs.readFileSync(path.join(root,"public/velocity-nav.svg")).toString("base64")
    source=source.replaceAll("/velocity-nav.svg","data:image/svg+xml;base64,"+image)
   }
  }

  const out=dest(file)
  fs.mkdirSync(path.dirname(out),{recursive:true})
  written.push(out)
  write(out,(mit?"// Adapted from shadcn/ui, MIT. See licenses/shadcn.md.\n":"// Adapted from Spectrum UI, Apache-2.0. See licenses/NOTICE.txt.\n")+source)
 }
 for(const e of entries.filter(e=>e.graph))visit(e.source)
 function dependencies(file,visited=new Set()){
  if(visited.has(file))return []
  visited.add(file)
  return [...imports.get(file),...edges.get(file).flatMap(child=>dependencies(child,visited))]
 }
 fs.writeFileSync(path.join(pkg,"graph-dependencies.json"),JSON.stringify(Object.fromEntries(entries.filter(e=>e.graph).map(e=>[e.id,[...new Set(dependencies(e.source))].sort()])),null,2)+"\n")
 console.log("Verified upstream graph:",seen.size,"files. External imports:",[...external].sort().join(", "))
 return written
}
