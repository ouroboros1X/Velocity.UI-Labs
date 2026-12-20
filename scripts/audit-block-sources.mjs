import fs from "node:fs"
import assert from "node:assert/strict"
import {createRequire} from "node:module"
const require=createRequire(import.meta.url)
const catalog=require("./block-audit-data.cjs")
const read=p=>fs.readFileSync(p,"utf8")
const json=p=>JSON.parse(read(p))
const blocks=[...json("content/block-catalog.json").blocks,...json("content/extensions.json").filter(x=>x.block)]
const brand=/spectrum|arihant|shadcn|heroui|hero-ui|nextui|aceternity|magic[ -]?ui|react[ -]?bits|davidhdev|jsrepo|21st\.dev|material[ -]ui|mui\.com|mui[ -]x|ant[ -]design|ant\.design|\bantd\b|mantine|tailwind[ -]?(?:plus|ui)|tailwindcss\.com\/plus/i
const metadata=/\b(?:referenceUrl|sourceUrl|originalUrl|attribution|inspiredBy)\b/i
const uiKit=/(?:from\s*|import\s*)["'](?:@mui\/|@mantine\/|@heroui\/|antd(?:\/|["'])|@shadcn\/)/i
const files=new Set(), findings=[], categories=new Map()
for(const b of blocks){
 const resource=json("public/r/"+b.slug+".json")
 assert.equal(resource.type,"registry:block",b.slug)
 const manifest=json("public/examples/"+b.slug+".json")
 for(const f of manifest.pages)files.add(f.path)
 for(const f of resource.files)assert.equal(f.content,read(f.path),f.path)
 files.add("public/r/"+b.slug+".json")
 const category=catalog.familyFor(b.slug)?.category||b.category
 const row=categories.get(category)||{category,blocks:0,variants:0,findings:0}
 row.blocks++;row.variants+=b.variants?.length||1;categories.set(category,row)
}
for(const file of ["content/block-catalog.json","content/extensions.json",...files]){
 const source=file==="content/extensions.json"?JSON.stringify(json(file).filter(x=>x.block)):read(file)
 for(const [index,line] of source.split("\n").entries()){
  const checks=[["brand",brand],["metadata",metadata],["UI kit import",uiKit]]
  for(const [kind,re] of checks)if(re.test(line))findings.push({file,line:index+1,kind,text:line.slice(0,160)})
 }
}
const report={blocks:blocks.length,sourceFiles:files.size,categories:[...categories.values()],findings}
fs.mkdirSync("artifacts",{recursive:true})
fs.writeFileSync("artifacts/block-source-audit.json",JSON.stringify(report,null,2)+"\n")
console.table(report.categories)
console.log({blocks:blocks.length,sourceFiles:files.size,findings:findings.length})
if(findings.length){console.log(findings.slice(0,20));process.exitCode=1}
