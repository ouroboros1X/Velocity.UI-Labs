import {chromium} from "playwright-core"
import {preview} from "vite"
import fs from "node:fs"
import assert from "node:assert/strict"
import {checks} from "./checks.mjs"
const registry = JSON.parse(fs.readFileSync("node_modules/velocity-ui-labs/registry.json"))
const server = await preview({preview:{host:"127.0.0.1",port:0}})
const base = "http://127.0.0.1:" + server.httpServer.address().port
const browser = await chromium.launch({executablePath:process.env.CHROME_PATH || "/usr/bin/google-chrome",args:["--no-sandbox"]})
const results = {}
try {
  const page = await browser.newPage({reducedMotion:"reduce"})
  page.setDefaultTimeout(2500)
  let errors = [], logs = []
  page.on("pageerror", e => errors.push(e.message))
  page.on("response", r => { if(r.status()>=400) errors.push(r.status()+" "+r.url()) })
  page.on("console", m => {
    if (m.type()==="error") errors.push(m.text())
    if (m.type()==="log") logs.push(m.text())
  })
  for(const {id,kind} of registry.entries){
    if(process.env.ONLY && !process.env.ONLY.split(",").includes(id))continue
    errors=[]; logs=[]
    const result = results[id] = {mounted:false,styled:false,assets:false,behavior:false,errors}
    try {
      await page.goto(base+"/#"+id,{waitUntil:"domcontentloaded"})
      const main = page.locator('main[data-example="'+id+'"]')
      await main.waitFor({state:"attached"})
      await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true)))))
      result.mounted=await main.evaluate(el=>!!el.childElementCount || !!el.textContent || document.querySelector('[role="dialog"]')!==null)
      result.styled=await main.evaluate(el=>getComputedStyle(el).paddingTop==="24px" && !!getComputedStyle(el).getPropertyValue("--vui-background").trim() && document.styleSheets.length>0)
      await page.evaluate(async()=>{await Promise.all([...document.images].map(async img=>{img.loading="eager"; await img.decode()}))})
      result.assets=true
      if(kind==="block"){
        await page.setViewportSize({width:390,height:820})
        await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>resolve(true))))
        result.mobileOverflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2)
        await page.setViewportSize({width:1280,height:800})
      }
      if(Object.hasOwn(checks,id)){
        await checks[id](page,main,logs)
        result.behavior=true
      }
      assert(result.mounted && result.styled,"Missing content or theme")
    } catch (error) {
      errors.push(error.message.slice(0,450))
    }
    if(errors.length) console.error(id,errors)
    if(errors.length || await page.locator('[role="dialog"]').count()) await page.goto("about:blank")
  }
  fs.writeFileSync("browser-results.json",JSON.stringify(results,null,2)+"\n")
  assert(Object.keys(results).length>0,"Empty browser selection")
  const failed = Object.entries(results).filter(([,r])=>r.errors.length)
  console.log("Browser examples",Object.keys(results).length,"failed",failed.length)
  if(failed.length)process.exitCode=1
} finally {await browser.close(); await server.close()}
