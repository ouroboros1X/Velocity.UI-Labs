// Run from an installed consumer. Externalize React in all four fixtures.
import fs from "node:fs"
import { gzipSync } from "node:zlib"
import { createRequire } from "node:module"
import { build, version as vite } from "vite"
import tailwind from "@tailwindcss/vite"
const require=createRequire(process.cwd()+"/package.json")
const cases={
 "button-root":["Button","velocity-ui-labs"],
 "button-subpath":["Button","velocity-ui-labs/button"],
 "dialog":["Dialog","velocity-ui-labs/dialog"],
 "agent-plan":["AgentPlan","velocity-ui-labs/blocks/agent-plan"]
}
const measurements={}
for(const [name,[symbol,from]] of Object.entries(cases)){
 const file=name+".mjs"
 fs.writeFileSync(file,'import { '+symbol+' } from "'+from+'";\nimport "./style.css";\nglobalThis.fixture = '+symbol+';\n')
 const result=await build({configFile:false,logLevel:"error",plugins:[tailwind()],build:{
  write:false,lib:{entry:file,formats:["es"],fileName:"fixture"},
  rolldownOptions:{external:["react","react-dom","react/jsx-runtime","react-dom/client"]}
 }})
 const outputs=(Array.isArray(result)?result:[result]).flatMap(x=>x.output)
 const js=outputs.filter(x=>x.type==="chunk").map(x=>x.code).join("\n")
 const css=outputs.filter(x=>x.type==="asset"&&x.fileName.endsWith(".css")).map(x=>String(x.source)).join("\n")
 const modules=outputs.filter(x=>x.type==="chunk").flatMap(x=>Object.entries(x.modules??{}).filter(([,v])=>v.renderedLength!==0).map(([id])=>id))
 measurements[name]={jsBytes:Buffer.byteLength(js),jsGzipBytes:gzipSync(js).length,cssBytes:Buffer.byteLength(css),cssGzipBytes:gzipSync(css).length,
  unrelatedHeavyModules:modules.filter(id=>/node_modules\/(recharts|three|framer-motion|motion)\//.test(id)).map(id=>id.split("node_modules/").pop()).slice(0,30)}
}
fs.writeFileSync("bundle-measurements.json",JSON.stringify({node:process.version,vite,tailwind:require("tailwindcss/package.json").version,
 settings:"Vite library ES build, minified, React and React DOM externalized, full package stylesheet included. Sizes describe fixtures only.",
 measurements},null,2)+"\n")
