import fs from "node:fs"
import path from "node:path"
import {fileURLToPath} from "node:url"
import {createHash} from "node:crypto"
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..")
const snapshot=JSON.parse(fs.readFileSync(path.join(root,"content/upstream-source-snapshot.json"),"utf8"))
export const blob=file=>{
 const bytes=fs.readFileSync(path.isAbsolute(file)?file:path.join(root,file))
 return createHash("sha1").update("blob "+bytes.length+"\0").update(bytes).digest("hex")
}
// Keep the immutable upstream snapshot keyed by the original repository paths.
export const upstreamPath=file=>file.replace(/^components\/velocity\/library\/blocks\//,"components/spectrumui/blocks/")
export function provenance(file){
 const upstream=snapshot.files[upstreamPath(file)]
 return !upstream?"No matching upstream path":blob(file)===upstream?"Exact upstream blob":"Modified upstream blob"
}
if(process.argv[1]?.endsWith("check-provenance.mjs")){
 const counts={}
 for(const file of Object.keys(snapshot.files)){const status=provenance(file);counts[status]=(counts[status]??0)+1}
 console.log({licenseMatches:blob(snapshot.licensePath)===snapshot.licenseBlob,counts})
}
