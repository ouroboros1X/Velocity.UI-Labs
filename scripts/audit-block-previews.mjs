import {createRequire} from "node:module"
import fs from "node:fs"
const require=createRequire(import.meta.url)
const {chromium}=require(process.env.PLAYWRIGHT_MODULE || "playwright")
const blocks=[...JSON.parse(fs.readFileSync("content/block-catalog.json")).blocks,...JSON.parse(fs.readFileSync("content/extensions.json")).filter(x=>x.block)]
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||"/usr/bin/google-chrome",headless:true,args:["--no-sandbox"]})
const failures=[]
let checked=0
fs.mkdirSync("artifacts",{recursive:true})
const checkpoint=()=>fs.writeFileSync("artifacts/block-preview-audit.json",JSON.stringify({checked,failures},null,2))
try {
 const jobs=blocks.flatMap(b=>Array.from({length:b.variants?.length||1},(_,choice)=>["light","dark"].map(theme=>({b,choice,theme}))).flat())
 let cursor=0
 async function worker(){
 const page=await browser.newPage()
 let errors=[]
 page.on("pageerror",e=>errors.push(e.message))
 page.on("console",m=>{if(m.type()==="error")errors.push(m.text())})
 page.on("response",r=>{if(r.status()>=400)errors.push(r.status()+" "+r.url())})
 while(cursor<jobs.length){
  const {b,choice,theme}=jobs[cursor++]

  errors=[]
  try{
   const res=await page.goto((process.env.WEBSITE_URL||"http://127.0.0.1:3000")+"/demo?item="+encodeURIComponent(b.slug)+"&choice="+choice+"&theme="+theme,{waitUntil:"domcontentloaded",timeout:20000})
   if(!res?.ok())throw Error("HTTP "+res?.status())
   const root=page.locator(".demo-root")
   await root.waitFor({timeout:10000})
   const box=await root.boundingBox()
   if(!box?.width||!box?.height)throw Error("Empty preview")
   const matches=await page.evaluate(()=>Array.from(document.querySelectorAll("a[href],pre,code,svg")).map(el=>el.getAttribute("href")||el.textContent||"").concat(document.body.innerText).filter(s=>/spectrumhq|shadcn|heroui|aceternity|reactbits|magicui|mantine|ant\.design|mui\.com|21st\.dev/i.test(s)).map(s=>s.slice(0,150)))
   if(matches.length||errors.length)failures.push({category:b.category,block:b.slug,choice,theme,matches,errors:[...errors]})
  }catch(e){failures.push({category:b.category,block:b.slug,choice,theme,reason:e.message})}
  checked++
  checkpoint()
 }
 await page.close()
 }
 await Promise.all(Array.from({length:4},()=>worker()))
}finally{await browser.close()}
fs.mkdirSync("artifacts",{recursive:true})
fs.writeFileSync("artifacts/block-preview-audit.json",JSON.stringify({checked,failures},null,2))
console.log({checked,failures:failures.length})
if(failures.length)process.exitCode=1
