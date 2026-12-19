import fs from "node:fs"
import path from "node:path"
import { createHash } from "node:crypto"
import {provenance} from "./check-provenance.mjs"
const read=p=>JSON.parse(fs.readFileSync(p,"utf8"))
const catalog=read("content/package-migration.json")
const pkg=read("packages/velocity-ui-labs/registry.json")
const byId=new Map(pkg.entries.map(e=>[e.id,e]))
const decisions=fs.existsSync("content/migration-decisions.json")?read("content/migration-decisions.json"):{}
const snapshot=read("content/upstream-source-snapshot.json")
const verification=read("content/package-verification.json")
const tar=path.join("artifacts",verification.tarball)
const hash=fs.existsSync(tar)?createHash("sha256").update(fs.readFileSync(tar)).digest("hex"):null
const verified=process.argv.includes("--verified")&&hash===verification.sha256&&verification.entries===pkg.entries.length
const nextFile="content/next-verification.json"
const nextVerified=verified&&fs.existsSync(nextFile)&&read(nextFile).sha256===hash
const browserIds=new Set(["shadcn-dialog","shadcn-popover","vx-number-field","vx-search-field","shadcn-carousel","shadcn-chart","agent-plan","vx-data-grid","vx-radio-button-group"])
const browserFile="content/browser-verification.json"
const report=fs.existsSync(browserFile)?read(browserFile):null
const results=verified&&report?.sha256===hash?report.results:{}
const entries=catalog.entries.map(e=>{
 const p=byId.get(e.id), source=e.sourceReview?.find(f=>f.path===e.implementation)
 const familyEntries=catalog.entries.filter(x=>x.family===e.family&&x.kind===e.kind)
 let blocker=null, status=p?"packaged":"pending"
 if(!p){
  const decision=decisions[e.id]
  if(decision){blocker=decision;status="blocked"}
  else if(!e.implementation){
   status="blocked"
   blocker={missing:"Local implementation and redistribution permission",why:"Only an external reference is cataloged",resolution:"Provide licensed source or implement the documented behavior independently",independentReplacement:true,reference:e.referenceUrl}
  } else if(source?.upstream==="No matching upstream path"){
   status="blocked"
   blocker={missing:"Verified reuse rights for "+e.implementation,why:"No matching pinned upstream file establishes its origin",resolution:"Supply source and license evidence or replace it independently",independentReplacement:true}
  } else {
   blocker={missing:"Portable implementation and behavioral verification for "+e.id,why:"The catalog example is not yet a supported package export",resolution:"Separate the reusable source from the demo, review its dependency licenses, and test the public API",independentReplacement:true}
  }
 }
 if(blocker){
  blocker.category=!e.implementation?"External-only demonstration":status==="blocked"?"Reuse permission unresolved":"Implementation coupled to website infrastructure"
  blocker.evidence=e.implementation?{path:e.implementation,match:source?.upstream}:e.referenceUrl
  blocker.ownerInput=null
 }
 const check=results[e.id]
 const browser=!!check?.mounted&&check.styled&&check.assets&&!check.errors.length
 const tested=browser&&check.behavior
 return {packaged:!!p,documented:!!p?.examples?.[0]?.usage,behaviorTested:tested,browserMounted:browser,
  packageSource:p?.source,verificationEvidence:browser?{sha256:hash,record:"content/browser-verification.json",id:e.id}:null,
  id:e.id,kind:e.kind,familyId:e.family,variantId:e.id,implementation:e.implementation,
  packageExport:p?.importPath??null,documentation:e.documentation,provenance:p?.provenance??e.provenance,
  migrationStatus:status,verificationStatus:p?(verified?"Tarball exports, types, SSR and Vite verified":"Prepared; see artifact verification record"):"Unverified",
  interactionStatus:tested?"Targeted browser checks passed":p?(nextVerified&&browserIds.has(e.id)?"Covered by Next production browser fixture":"Not comprehensively behavior-tested"):"Unverified",blocker,
  familyStatus:familyEntries.every(x=>byId.has(x.id))?"all entries packaged":familyEntries.some(x=>byId.has(x.id))?"partial":"unported"}
})
const families=new Map()
for(const e of entries){const key=e.kind+":"+e.familyId;families.set(key,e.familyStatus)}
const count=kind=>({
 families:[...families.keys()].filter(k=>k.startsWith(kind+":")).length,
 fullyPackagedFamilies:[...families].filter(([k,v])=>k.startsWith(kind+":")&&v==="all entries packaged").length,
 partialFamilies:[...families].filter(([k,v])=>k.startsWith(kind+":")&&v==="partial").length,
 unportedFamilies:[...families].filter(([k,v])=>k.startsWith(kind+":")&&v==="unported").length,
 entries:entries.filter(e=>e.kind===kind).length,packagedEntries:entries.filter(e=>e.kind===kind&&e.migrationStatus==="packaged").length
})
const upstreamRoot="packages/velocity-ui-labs/src/upstream"
const mitFiles=read("packages/velocity-ui-labs/shadcn-provenance.json")
const shippedLicenseFiles={apacheExact:0,apacheReviewedModified:0,mitReviewed:0}
function countSources(dir){
 for(const name of fs.readdirSync(dir)){
  const file=path.join(dir,name)
  if(fs.statSync(file).isDirectory()){countSources(file);continue}
  const source=path.relative(upstreamRoot,file)
  if(mitFiles[source])shippedLicenseFiles.mitReviewed++
  else if(provenance(source)==="Exact upstream blob")shippedLicenseFiles.apacheExact++
  else if(provenance(source)==="Modified upstream blob")shippedLicenseFiles.apacheReviewedModified++
  else throw Error("Unclassified shipped source "+source)
 }
}
countSources(upstreamRoot)
const summary={component:count("component"),block:count("block"),totalEntries:entries.length,
 packagedEntries:byId.size,blockedEntries:entries.filter(e=>e.migrationStatus==="blocked").length,
 pendingEntries:entries.filter(e=>e.migrationStatus==="pending").length,verifiedExamples:verified?byId.size:0,
 documentationEntries:pkg.entries.filter(e=>fs.existsSync("packages/velocity-ui-labs/docs/entries/"+e.id+".json")).length,
 licenseReviewedShadcnFiles:Object.keys(read("packages/velocity-ui-labs/shadcn-provenance.json")).length,
 reviewedModifiedUpstreamFiles:Object.keys(read("packages/velocity-ui-labs/reviewed-modifications.json")).length,
 shippedLicenseFiles,
 browserMounts:entries.filter(e=>e.browserMounted).length,behaviorTested:entries.filter(e=>e.behaviorTested).length,independentReplacements:pkg.entries.filter(e=>e.provenance.status==="Independent replacement").length,
 productionBrowserFixtureEntries:nextVerified?entries.filter(e=>e.migrationStatus==="packaged"&&browserIds.has(e.id)).length:0,
 licenseReview:"See shadcn-provenance.json, reviewed-modifications.json and upstream snapshot. Unmatched sources remain unresolved.",
 snapshotCommit:snapshot.commit}
fs.writeFileSync("content/migration-checklist.json",JSON.stringify({schemaVersion:1,summary,entries},null,2)+"\n")
console.log(JSON.stringify(summary))
