import fs from "node:fs"
import {createHash} from "node:crypto"
const [before,after]=process.argv.slice(2)
if(!before||!after)throw Error("Usage: node scripts/diff-registry.mjs old.json new.json")
const read=p=>JSON.parse(fs.readFileSync(p,"utf8"))
const a=read(before),b=read(after)
if(a.schemaVersion!==b.schemaVersion)throw Error("Compare schema versions before comparing entries")
const left=new Map(a.entries.map(e=>[e.id,e])),right=new Map(b.entries.map(e=>[e.id,e]))
const hash=x=>createHash("sha256").update(JSON.stringify(x)).digest("hex")
console.log(JSON.stringify({added:[...right.keys()].filter(k=>!left.has(k)).sort(),removed:[...left.keys()].filter(k=>!right.has(k)).sort(),changed:[...right.keys()].filter(k=>left.has(k)&&hash(left.get(k))!==hash(right.get(k))).sort()},null,2))
