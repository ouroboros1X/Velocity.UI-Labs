import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { createHash } from "node:crypto"
import { execFileSync, spawn } from "node:child_process"
import { setTimeout as delay } from "node:timers/promises"
const root = process.cwd(), record = JSON.parse(fs.readFileSync("content/package-verification.json","utf8"))
const tar = path.resolve("artifacts",record.tarball)
const sha = createHash("sha256").update(fs.readFileSync(tar)).digest("hex")
if (sha !== record.sha256) throw Error("Tarball checksum differs from Vite verification")
const dir = fs.mkdtempSync(path.join(os.tmpdir(),"velocity-next-"))
const cleanEnv = Object.fromEntries(Object.entries(process.env).filter(([key])=>!/^npm_/i.test(key)))
const env = { ...cleanEnv, npm_config_cache: process.env.npm_config_cache || path.join(os.tmpdir(),"velocity-npm-cache"), NEXT_TELEMETRY_DISABLED: "1" }
const run = (cmd,args) => execFileSync(cmd,args,{cwd:dir,env,stdio:"inherit"})
let server
try {
 fs.cpSync(path.join(root,"fixtures/next-consumer"),dir,{recursive:true})
 fs.writeFileSync(path.join(dir,"package.json"),JSON.stringify({name:"velocity-next-consumer",private:true,type:"module"}))
 run("npm",["install",tar,"next@16.2.12","react@19.2.8","react-dom@19.2.8","tailwindcss@4","@tailwindcss/postcss@4","typescript@5.9.3","@types/react@19","@types/node@24","@types/react-dom@19","playwright-core","recharts@2","--prefer-offline","--ignore-scripts","--no-audit","--no-fund"])
 run("npm",["ls","react","react-dom","--all"])
 run(process.execPath,["node_modules/next/dist/bin/next","build","--webpack"])
 server=spawn(process.execPath,["node_modules/next/dist/bin/next","start","-H","127.0.0.1","-p","4387"],{cwd:dir,env,stdio:"inherit"})
 let ready=false
 for(let i=0;i<90;i++){
  if(server.exitCode!==null)throw Error("Next server exited")
  try { if((await fetch("http://127.0.0.1:4387")).ok){ready=true;break} } catch {}
  await delay(1000)
 }
 if(!ready)throw Error("Next server did not start")
 run(process.execPath,["browser.mjs"])
 fs.writeFileSync(path.join(root,"content/next-verification.json"),JSON.stringify({sha256:sha,next:"16.2.12",node:process.version,checks:["Clean tarball install","React dependency tree","App Router webpack production build","Server component imports","Client wrapper and hydration","Dialog and popover portals","Number and search fields","Carousel","Table sorting and selection","Radio keyboard navigation"],browser:process.env.CHROME_PATH||"/usr/bin/google-chrome"},null,2)+"\n")
 execFileSync(process.execPath,["scripts/reconcile-migration.mjs","--verified"],{cwd:root,stdio:"inherit"})
} finally {
 if(server&&server.exitCode===null){server.kill(); await new Promise(resolve=>server.once("exit",resolve))}
 if(!process.env.VELOCITY_KEEP_CONSUMER)fs.rmSync(dir,{recursive:true,force:true})
}
