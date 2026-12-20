import {pageMetadata, siteUrl} from "@/lib/seo"
import fs from "node:fs"
import {notFound} from "next/navigation"
import index from "@/content/docs/index.json"
import type {DocFamily} from "../types"
import {DocPage} from "../view"

export async function generateMetadata({params}:{params:Promise<{id:string}>}) {
 const {id}=await params
 const family=index.find(x=>x.id===id||x.variants.some(v=>v.id===id))
 if(!family)return {robots:{index:false,follow:false}}
 const doc=JSON.parse(fs.readFileSync(process.cwd()+"/content/docs/"+family.id+".json","utf8")) as DocFamily
 const variant=doc.variants.find(v=>v.id===id)
 const description=variant?.description || `Explore ${family.name}, a Velocity UI React ${family.block?"block":"component"} with source code, usage and setup instructions.`
 return pageMetadata(family.name+" — React "+(family.block?"Block":"Component"),description,"/docs/"+id,!!variant?.source)
}

export default async function Page({params}:{params:Promise<{id:string}>}) {
 const {id}=await params
 const family=index.find(x=>x.id===id||x.variants.some(v=>v.id===id))
 if(!family)notFound()
 const doc=JSON.parse(fs.readFileSync(process.cwd()+"/content/docs/"+family.id+".json","utf8")) as DocFamily
 const variant=doc.variants.find(v=>v.id===id)
 const structured={"@context":"https://schema.org","@type":"TechArticle",headline:doc.name+" — Velocity UI",description:variant?.description||"React component documentation",url:siteUrl+"/docs/"+id}
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structured).replace(/</g,"\\u003c")}}/><DocPage doc={doc} selected={id}/></>
}
