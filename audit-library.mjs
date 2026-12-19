import ts from "typescript"
import fs from "node:fs"
import {createRequire} from "node:module"
import assert from "node:assert/strict"
const require=createRequire(import.meta.url), root=process.cwd(), catalog={}
const read=p=>fs.readFileSync(p,"utf8")
const json=p=>JSON.parse(read(p))
new Function("exports","require",ts.transpile(read("app/catalog.ts"),{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020,esModuleInterop:true}))(catalog,id=>require(id.replace("@/",root+"/")))
const {catalog:families,categories,hrefFor,familyFor}=catalog
const errors=[], seen=new Set(), routes=new Set(), rows=[]
const raw=[{slug:"aurora"},{slug:"studio-pass"},...json("content/shadcn.json"),...json("content/aceternity.json"),...json("content/component-catalog.json"),...json("content/block-catalog.json").blocks,...json("content/extensions.json")]
const rawIds=new Set()
for(const item of raw){
  if(rawIds.has(item.slug)||!item.slug)errors.push("Duplicate or missing raw ID "+item.slug)
  rawIds.add(item.slug)
}

for(const family of families){
  const category=family.category
  if(!(family.block ? catalog.blockCategories : categories).includes(category)) errors.push("Category "+family.slug)
  for(const item of family.examples){
    const route=hrefFor(item.slug)
    if(seen.has(item.slug)||routes.has(route)||!route||route.includes("undefined")||familyFor(item.slug)!==family) errors.push("Identity "+item.slug)
    seen.add(item.slug);routes.add(route)
    const manifest="public/examples/"+item.slug+".json"
    const source=fs.existsSync(manifest)?json(manifest):null
    if(!item.thumbnail&&(!source?.pages?.length||source.pages.some(p=>!fs.existsSync(p.path)||!fs.existsSync("public"+p.url)))) errors.push("Source "+item.slug)
    rows.push({id:item.slug,family:family.slug,name:family.name,category,type:family.block?"block":"component",route,source:source?.pages?.[0]?.path??null,external:!!item.thumbnail})
  }
}
const totals={components:families.filter(x=>!x.block).length,blocks:families.filter(x=>x.block).length,examples:rows.length}
for(const [type,menu] of [["component",categories],["block",catalog.blockCategories]]){
  const count=menu.reduce((n,c)=>n+families.filter(x=>!!x.block===(type==="block")&&x.category===c).length,0)
  if(count!==totals[type+"s"])errors.push("Category total "+type)
}
const historical=json("content/integration-audit.json")
const sources=[
  ...historical.map(x=>({website:new URL(x.url).hostname,name:x.name,url:x.url,id:x.target,status:"Unverified",historicalDecision:x.status,license:x.license})),
  ...["shadcn","aceternity"].flatMap(n=>json("content/"+n+".json").map(x=>({website:new URL(x.url).hostname,name:x.name,url:x.url,id:x.slug,status:x.thumbnail?"Blocked or unverified":"Unverified",license:n==="shadcn"?"MIT; verify individual registry notices":"Verify individual terms"}))),
  ...json("content/component-catalog.json").map(x=>({website:"ui.spectrumhq.in",name:x.name,url:"https://ui.spectrumhq.in/docs/"+x.slug,id:x.slug,status:"Unverified",license:"Local source provenance requires review"}))
].map(x=>{const local=rows.find(r=>r.id===x.id);return {...x,route:local?.route??null,variantCoverage:local?"Local family available; source parity unverified":"Unverified",differences:"Behavior and visual equivalence require source comparison",followUp:"Verify upstream implementation, variants and license",status:!local?"Missing or unverified":local.external?"Blocked or unverified":"Partial implementation"}})
fs.writeFileSync("content/library-integrity.json",JSON.stringify({date:"2026-12-16",totals,errors,entries:rows},null,2)+"\n")
fs.writeFileSync("content/source-coverage.json",JSON.stringify({date:"2026-12-16",scope:"Repository reference records; upstream parity unverified",sources},null,2)+"\n")
console.log(totals,"errors",errors.length,errors.slice(0,15))
assert.equal(errors.length,0)
