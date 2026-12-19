import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import {execFileSync} from "node:child_process"
import {createHash} from "node:crypto"
const root=process.cwd(), pkg=path.join(root,"packages/velocity-ui-labs"), artifacts=path.join(root,"artifacts")
fs.mkdirSync(artifacts,{recursive:true})
const cleanEnv=Object.fromEntries(Object.entries(process.env).filter(([key])=>!/^npm_/i.test(key)))
cleanEnv.npm_config_cache=process.env.npm_config_cache||path.join(os.tmpdir(),"velocity-npm-cache")
const run=(cmd,args,cwd)=>execFileSync(cmd,args,{cwd,stdio:"inherit",env:cleanEnv})
run("npm",["run","package:prepare"],root)
const output=execFileSync("npm",["pack","--ignore-scripts","--json","--pack-destination",artifacts],{cwd:pkg,encoding:"utf8",env:cleanEnv,maxBuffer:64*1024*1024})
const [packed]=JSON.parse(output)
for(const f of packed.files)if(/(^|\/)(\.env[^/]*|\.npmrc|node_modules|\.git|.*\.pem|.*\.key)(\/|$)/i.test(f.path))throw Error("Unexpected file "+f.path)
const tarball=path.join(artifacts,packed.filename)
const packedHash=createHash("sha256").update(fs.readFileSync(tarball)).digest("hex")
const dir=fs.mkdtempSync(path.join(os.tmpdir(),"velocity-consumer-"))
try {
fs.writeFileSync(path.join(dir,"package.json"),JSON.stringify({name:"velocity-consumer-check",private:true,type:"module"}))
run("npm",["install",tarball,"react@19.2.8","react-dom@19.2.8","tailwindcss@4","vite","@tailwindcss/vite","typescript@5.9.3","@types/react@19","@types/react-dom@19","playwright-core","--prefer-offline","--no-audit","--no-fund"],dir)
const registry=JSON.parse(fs.readFileSync(path.join(dir,"node_modules/velocity-ui-labs/registry.json"),"utf8"))
const write=(f,s)=>fs.writeFileSync(path.join(dir,f),s)
fs.mkdirSync(path.join(dir,"examples"))
for(const e of registry.entries)write("examples/"+e.id+".tsx",e.examples[0].usage)
fs.cpSync(path.join(root,"fixtures/catalog-consumer"),dir,{recursive:true})
write("index.html",'<!doctype html><html class="velocity-ui-labs"><head><link rel="icon" href="data:,"></head><body><div id="root"></div><script type="module" src="/main.tsx"></script></body></html>')
write("style.css",'@import "tailwindcss";\n@import "velocity-ui-labs/styles.css";\n')
write("styles.d.ts",'declare module "*.css"\n')
write("vite.config.mjs",'import {defineConfig} from "vite"\nimport tailwindcss from "@tailwindcss/vite"\nexport default defineConfig({plugins:[tailwindcss()]})\n')
write("tsconfig.json",JSON.stringify({compilerOptions:{target:"ES2022",module:"ESNext",moduleResolution:"Bundler",jsx:"react-jsx",types:["vite/client"],strict:true,skipLibCheck:true,noEmit:true},include:["*.tsx","*.d.ts","examples/*.tsx"]}))
write("exports.mjs",'import assert from "node:assert/strict"\nimport React from "react"\nimport {renderToString} from "react-dom/server"\nimport * as root from "velocity-ui-labs"\nimport registry from "./node_modules/velocity-ui-labs/registry.json" with {type:"json"}\nfor(const e of registry.entries){const sub=await import(e.importPath);for(const n of e.exports){assert.ok(n in sub,n);assert.ok(n in root,n)}}\nassert.match(renderToString(React.createElement(root.Button,null,"Save")),/Save/)\n')
write("ssr.mjs",'import {createServer} from "vite"\nimport React from "react"\nimport {renderToString} from "react-dom/server"\nimport registry from "./node_modules/velocity-ui-labs/registry.json" with {type:"json"}\nconst server=await createServer({server:{middlewareMode:true},appType:"custom"})\ntry{for(const e of registry.entries){const m=await server.ssrLoadModule("/examples/"+e.id+".tsx");try{renderToString(React.createElement(m.default))}catch(error){throw Error("SSR failed for "+e.id,{cause:error})}}}finally{await server.close()}\nconsole.log("All usage examples server-rendered")\n')
run(process.execPath,["exports.mjs"],dir)
run(process.execPath,["ssr.mjs"],dir)
run(process.execPath,["node_modules/typescript/bin/tsc"],dir)
run(process.execPath,["node_modules/vite/bin/vite.js","build"],dir)
run(process.execPath,["browser.mjs"],dir)
const results=JSON.parse(fs.readFileSync(path.join(dir,"browser-results.json"),"utf8"))
if(registry.entries.some(e=>!results[e.id] || results[e.id].errors.length))throw Error("Incomplete consumer checks")
fs.copyFileSync(path.join(root,"scripts/measure-bundles.mjs"),path.join(dir,"measure-bundles.mjs"))
run(process.execPath,["measure-bundles.mjs"],dir)
const sha256=createHash("sha256").update(fs.readFileSync(tarball)).digest("hex")
if(sha256!==packedHash)throw Error("Tarball changed during verification")
fs.writeFileSync(path.join(root,"content/browser-verification.json"),JSON.stringify({sha256,results},null,2)+"\n")
const measurements=JSON.parse(fs.readFileSync(path.join(dir,"bundle-measurements.json"),"utf8"))
fs.writeFileSync(path.join(root,"content/bundle-measurements.json"),JSON.stringify({...measurements,sha256},null,2)+"\n")
fs.writeFileSync(path.join(root,"content/package-verification.json"),JSON.stringify({
 schemaVersion:1,tarball:packed.filename,sha256,
 package:registry.package,entries:registry.entries.length,
 node:process.version, checks:["Tarball file inspection","All root and subpath exports","TypeScript usage examples","React SSR usage examples","Vite production build"],
 vite:{version:measurements.vite,clientDirectiveWarnings:"Vite/Rolldown warns when bundling client directives in examples, package modules and dependencies. Next.js webpack client boundaries were tested separately."},
 limitations:["Mount, theme and asset checks cover all examples. See the browser record for targeted interactions."]
},null,2)+"\n")
run(process.execPath,["scripts/reconcile-migration.mjs","--verified"],root)
console.log("Verified tarball",tarball,"in",dir)

} finally {
 if(!process.env.VELOCITY_KEEP_CONSUMER)fs.rmSync(dir,{recursive:true,force:true})
}
