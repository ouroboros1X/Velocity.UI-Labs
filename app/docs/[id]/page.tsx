import fs from "node:fs"
import {notFound} from "next/navigation"
import index from "@/content/docs/index.json"
import type {DocFamily} from "../types"
import {DocPage} from "../view"

export default async function Page({params}:{params:Promise<{id:string}>}) {
 const {id}=await params
 const family=index.find(x=>x.id===id||x.variants.some(v=>v.id===id))
 if(!family)notFound()
 const doc=JSON.parse(fs.readFileSync(process.cwd()+"/content/docs/"+family.id+".json","utf8")) as DocFamily
 return <DocPage doc={doc} selected={id}/>
}
