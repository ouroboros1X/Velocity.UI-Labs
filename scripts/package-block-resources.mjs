import fs from "node:fs"
import path from "node:path"
const read = file => JSON.parse(fs.readFileSync(file,"utf8"))
const blocks = [...read("content/block-catalog.json").blocks,...read("content/extensions.json").filter(x=>x.block)]
const out = "packages/velocity-ui-labs/block-resources"
fs.mkdirSync(out,{recursive:true})
for(const {slug} of blocks){
  const item=read("public/r/"+slug+".json")
  if(item.type!=="registry:block" || !item.files?.length) throw Error("Invalid block "+slug)
  fs.writeFileSync(path.join(out,slug+".json"),JSON.stringify(item)+"\n")
}
fs.writeFileSync(path.join(out,"index.json"),JSON.stringify(blocks.map(x=>x.slug).sort())+"\n")
console.log("Packaged",blocks.length,"block resources")
