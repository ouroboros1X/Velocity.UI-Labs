import fs from "node:fs"
import path from "node:path"
const read = p => fs.readFileSync(p,"utf8")
const blocks = [...JSON.parse(read("content/block-catalog.json")).blocks, ...JSON.parse(read("content/extensions.json")).filter(x=>x.block)]
const brands = /spectrum(?:hq|[- ]?ui)?|arihant|shadcn|heroui|hero-ui|nextui|aceternity|magic[- ]?ui|react[- ]?bits|davidhdev|jsrepo|21st\.dev|material[- ]ui|mui\.com|mui[- ]x|ant[- ]design|ant\.design|\bantd\b|mantine|tailwind[- ]?plus|tailwindui|tailwind[- ]ui|tailwindcss\.com\/plus/gi
const refs = /referenceUrl|sourceUrl|originalUrl|inspired[ -]by|\b(?:references?|credits|attribution)\b/gi
const categories = new Map(), findings = []
const rawCategories = new Map()
for (const b of blocks) {
 const raw=rawCategories.get(b.category)??{category:b.category,blocks:0,variants:0}
 raw.blocks++; raw.variants+=b.variants?.length||1; rawCategories.set(b.category,raw)
 const key=b.category.toLowerCase()
 const c=categories.get(key)??{category:key,blocks:0,variants:0}
 c.blocks++; c.variants+=b.variants?.length||1; categories.set(key,c)
 for(const file of ["components/blocks/examples/"+b.slug+".tsx","public/r/"+b.slug+".json"]) {
  if(!fs.existsSync(file)){findings.push({block:b.slug,file,reason:"missing"});continue}
  for(const [i,line] of read(file).split("\n").entries()){
   const matches=[...line.matchAll(brands),...line.matchAll(refs)].map(m=>m[0])
   if(matches.length)findings.push({category:key,block:b.slug,file,line:i+1,matches})
  }
 }
}
const report={rawCategories:[...rawCategories.values()],blocks:blocks.length,variants:[...categories.values()].reduce((s,c)=>s+c.variants,0),categories:[...categories.values()],findings}
fs.mkdirSync("artifacts",{recursive:true})
fs.writeFileSync("artifacts/block-audit.json",JSON.stringify(report,null,2)+"\n")
console.table(report.categories)
console.log("Blocks",report.blocks,"Variants",report.variants,"Findings",findings.length)
