import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import assert from "node:assert/strict"
import {spawnSync} from "node:child_process"
const cli=path.resolve("packages/velocity-ui-labs/velocity.mjs")
const resources=path.resolve("packages/velocity-ui-labs/block-resources")
const ids=JSON.parse(fs.readFileSync(path.join(resources,"index.json")))
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),"velocity-cli-"))
try {
 const bin=path.join(tmp,"bin"); fs.mkdirSync(bin)
 fs.writeFileSync(path.join(bin,"npm"),"#!/bin/sh\nexit 0\n",{mode:0o755})
 const cwd=path.join(tmp,"project");fs.mkdirSync(cwd)
 const run=(...args)=>spawnSync(process.execPath,[cli,...args],{cwd,encoding:"utf8",env:{...process.env,PATH:bin+path.delimiter+process.env.PATH}})
 for(const id of ids){
  const data=JSON.parse(fs.readFileSync(path.join(resources,id+".json")))
  assert.equal(data.name,id)
  for(const f of data.files){
   assert(!path.isAbsolute(f.target)&&!f.target.split("/").includes(".."))
   assert.equal(typeof f.content,"string")
  }
 }
 const id=ids[0]
 assert.equal(run("info","blocks/"+id).status,0)
 assert.equal(run("add","blocks/"+id).status,0)
 const data=JSON.parse(fs.readFileSync(path.join(resources,id+".json")))
 for(const f of data.files)assert.equal(fs.readFileSync(path.join(cwd,f.target),"utf8"),f.content)
 assert.equal(run("add","blocks/"+id).status,0)
 fs.writeFileSync(path.join(cwd,data.files[0].target),"local edit")
 assert.notEqual(run("add","blocks/"+id).status,0)
 console.log(ids.length+" resources validated; install, repeat and conflict tests passed (npm stubbed)")
} finally {fs.rmSync(tmp,{recursive:true,force:true})}
