// Run against the local dev server with Chrome installed.
import { spawn } from "node:child_process"
import { mkdtempSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import assert from "node:assert/strict"
const dir = mkdtempSync(join(tmpdir(), "velocity-browser-"))
const port = 19229
const chrome = spawn(process.env.CHROME_PATH || "/usr/bin/google-chrome", [
  "--headless", "--no-sandbox", "--enable-unsafe-swiftshader", "--use-gl=angle", "--use-angle=swiftshader", "--remote-debugging-port=" + port,
  "--user-data-dir=" + dir, "about:blank",
], { stdio: "ignore" })
const sleep = ms => new Promise(r => setTimeout(r, ms))
let ws
try {
  let targets
  for (let i=0; i<100; i++) {
    try { targets = await (await fetch("http://127.0.0.1:"+port+"/json")).json(); break } catch { await sleep(100) }
  }
  assert(targets?.length, "Chrome debugging endpoint unavailable")
  ws = new WebSocket(targets.find(t => t.type === "page").webSocketDebuggerUrl)
  await new Promise((resolve,reject) => { ws.onopen=resolve; ws.onerror=reject })
  let id=0
  const pending = new Map()
  ws.onmessage = e => {
    const m=JSON.parse(e.data), p=pending.get(m.id)
    if (p) { pending.delete(m.id); m.error ? p.reject(Error(m.error.message)) : p.resolve(m.result) }
  }
  const send = (method,params={}) => new Promise((resolve,reject) => {
    const n=++id; pending.set(n,{resolve,reject}); ws.send(JSON.stringify({id:n,method,params}))
  })
  const evaluate = async expression => {
    const r=await send("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true})
    if(r.exceptionDetails) throw Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text)
    return r.result.value
  }
  const waitFor = async expression => {
    for(let i=0;i<150;i++){ if(await evaluate(expression)) return; await sleep(200) }
    throw Error("Timed out: "+expression+"\nRendered page: "+await evaluate("document.body.innerText.slice(0,5000)"))
  }
  const base=process.env.WEBSITE_URL || "http://127.0.0.1:3000"
  await send("Page.enable")
  await send("Page.navigate",{url:base+"/demo?item=sticker-peel"})
  await waitFor("Array.from(document.querySelectorAll('button')).some(b=>b.textContent.trim()==='Peel off')")
  await evaluate("Array.from(document.querySelectorAll('button')).find(b=>b.textContent.trim()==='Peel off').click()")
  await waitFor("Array.from(document.querySelectorAll('button')).some(b=>b.textContent.trim()==='Reset')")
  await evaluate("Array.from(document.querySelectorAll('button')).find(b=>b.textContent.trim()==='Reset').click()")
  await waitFor("Array.from(document.querySelectorAll('button')).some(b=>b.textContent.trim()==='Peel off')")
  await send("Page.navigate",{url:base+"/demo?item=chroma-grid"})
  await waitFor("document.querySelectorAll('img[alt=\"Blue coastal mountains\"]').length > 0")
  const rect=await evaluate("(()=>{const r=document.querySelector('img[alt=\"Blue coastal mountains\"]').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()")
  await send("Input.dispatchMouseEvent",{type:"mouseMoved",...rect})
  await waitFor("document.querySelectorAll('img[aria-hidden=true]').length > 0")
  await send("Page.navigate",{url:base+"/demo?item=shape-blur"})
  await waitFor("document.body?.textContent.includes('Maximum blur')")
  await send("Page.navigate",{url:base+"/demo?item=noise-overlay"})
  await waitFor("document.body?.textContent.includes('Animate grain')")
  await evaluate("document.querySelector('input[type=checkbox]').click()")
  await send("Emulation.setDeviceMetricsOverride",{width:390,height:844,deviceScaleFactor:2,mobile:true})
  assert(await evaluate("document.documentElement.scrollWidth <= innerWidth"), "Mobile preview overflows")
  console.log("Browser checks passed: sticker peel/reset, chroma pointer reveal, shape blur preview, noise animation control, mobile overflow")
} finally {
  ws?.close()
  chrome.kill()
  await sleep(200)
  try { rmSync(dir,{recursive:true,force:true}) } catch {}
}
