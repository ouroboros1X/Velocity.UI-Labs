import fs from "node:fs"
const read=p=>JSON.parse(fs.readFileSync(p,"utf8"))
const index=read("content/library-integrity.json")
const records=read("content/source-coverage.json").sources
const normalize=s=>s.toLowerCase().replace(/[^a-z0-9]/g,"")
const canonical=u=>u.replace(/\/components\/base\//,"/components/").replace("/en/docs/","/docs/").replace(/\/$/,"")
const output=[]
for(const site of ["shadcn","aceternity","heroui","heroui-pro","spectrum"]){
 const links=read("content/reference-indexes/ref-"+site+".json")
 const relevant=Object.entries(links).filter(([url])=>site==="spectrum"?/\/docs\/[^/]+$/.test(url):site==="heroui"||site==="heroui-pro"?/\/components\/[^/]+$/.test(url):site==="shadcn"?/\/components\/base\/[^/]+$/.test(url):/\/(components|blocks|interactions|pages|templates)\/[^/]+$/.test(url))
 for(const [url,name] of relevant){
  const exact=records.filter(r=>canonical(r.url)===canonical(url))
  const candidates=exact.length?exact:index.entries.filter(r=>normalize(r.name)===normalize(name))
  const local=candidates.find(r=>r.type==="component")||candidates[0]
  const row=local?.route?local:index.entries.find(r=>r.id===local?.id)
  const verifiedUrl=exact.length>0
  output.push({website:site,name,url,localId:row?.id??null,route:row?.route??null,
    status:row?(row.external?"Blocked or unverified":verifiedUrl?"Partial implementation":"Duplicate mapping"):"Missing",
    variantCoverage:row?"Local family variants; upstream variants unverified":"Unverified",
    differences:row?"Name or metadata match only. Visual and behavior parity unverified.":"No matching local family found.",
    license:site==="heroui-pro"?"Commercial terms apply":site==="heroui"?"Apache-2.0 for open source":site==="shadcn"?"MIT; check source notices":"Check individual source terms",
    followUp:row?"Compare source, interactions and variants":"Review scope and implement original equivalent if permitted"})
 }
}
fs.writeFileSync("content/reference-coverage.json",JSON.stringify({date:"2026-12-16",scope:"Public linked indexes, including linked blocks and pages for Aceternity. Pagination and authenticated catalogs may contain more. Name matches are candidates only.",entries:output},null,2)+"\n")
console.log(output.length,Object.fromEntries([...new Set(output.map(x=>x.status))].map(s=>[s,output.filter(x=>x.status===s).length])))
