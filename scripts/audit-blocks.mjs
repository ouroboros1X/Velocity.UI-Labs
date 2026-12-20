import fs from "node:fs"
import {createRequire} from "node:module"
const require=createRequire(import.meta.url)
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||"playwright")
const catalog=require("./block-audit-data.cjs")
const read=p=>JSON.parse(fs.readFileSync(p,"utf8"))
const blocks=[...read("content/block-catalog.json").blocks,...read("content/extensions.json").filter(x=>x.block)]
const base=process.env.WEBSITE_URL||"http://127.0.0.1:3000"
const brand=/spectrum|arihant|shadcn|heroui|hero-ui|nextui|aceternity|magic[ -]?ui|react[ -]?bits|davidhdev|jsrepo|21st\.dev|material[ -]ui|mui\.com|mui[ -]x|ant[ -]design|ant\.design|\bantd\b|mantine|tailwind[ -]?(?:plus|ui)|tailwindcss\.com\/plus/i
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||"/usr/bin/google-chrome",headless:true,args:["--no-sandbox"]})
const failures=[], categories=[]
let views=0, cursor=0
fs.mkdirSync("artifacts",{recursive:true})
function save(){fs.writeFileSync("artifacts/block-detail-audit.json",JSON.stringify({blocks:blocks.length,views,categories,failures},null,2)+"\n")}
async function inspect(page,context,errors){
 const findings=await page.evaluate(()=>{
  const texts=[document.body.innerText,...Array.from(document.querySelectorAll("a[href],svg,code,pre")).map(el=>el.getAttribute("href")||el.textContent||"")]
  const headings=Array.from(document.querySelectorAll("h1,h2,h3,h4")).map(el=>el.textContent?.trim()).filter(t=>/^(references?|credits|original source|original website|inspired by)$/i.test(t||""))
  return {texts,headings}
 })
 const matches=findings.texts.filter(t=>brand.test(t)).map(t=>t.slice(0,140))
 if(matches.length||findings.headings.length||errors.length)failures.push({...context,matches,headings:findings.headings,errors:[...errors]})
 views++
}
try {
 const sidebar=await browser.newPage()
 await sidebar.goto(base+"/#blocks",{waitUntil:"domcontentloaded"})
 for(const name of catalog.blockCategories){
  const id=name.toLowerCase().replace(/[^a-z]+/g,"-")
  const link=sidebar.locator('a[href="#blocks/'+id+'"]').first()
  try{await link.waitFor({timeout:5000});await link.click();categories.push(name)}
  catch(e){failures.push({category:name,reason:e.message.slice(0,200)})}
 }
 await sidebar.close()
 async function worker(){
  const page=await browser.newPage()
  let errors=[]
  page.on("pageerror",e=>errors.push(e.message))
  page.on("console",m=>{if(m.type()==="error")errors.push(m.text())})
  page.on("response",r=>{if(r.status()>=400)errors.push(r.status()+" "+r.url())})
  for(;;){
   const b=blocks[cursor++];if(!b)break
   const route=catalog.hrefFor(b.slug)
   try{
    errors=[]
    await page.goto(base+"/"+route,{waitUntil:"domcontentloaded",timeout:30000})
    await page.locator(".v-tools").waitFor({timeout:15000})
    const context={category:b.category,block:b.slug}
    const variants=b.variants?.length||1
    for(let choice=0;choice<variants;choice++){
     const button=page.locator(".v-variants button").nth(choice)
     if(variants>1)await button.click()
     for(const theme of ["light","dark"]){
      await page.getByLabel("Preview theme").selectOption(theme)
      const box=await page.locator(".v-stage").boundingBox()
      if(!box?.width||!box?.height)throw Error("Empty preview")
      await inspect(page,{...context,choice,theme,tab:"Preview"},errors)
     }
     for(const tab of ["Code","Install"]){
      await page.locator(".v-tools").getByRole("button",{name:tab,exact:true}).click()
      await page.waitForTimeout(30)
      await inspect(page,{...context,choice,tab},errors)
     }
     await page.locator(".v-tools").getByRole("button",{name:"Preview",exact:true}).click()
    }
   }catch(e){failures.push({block:b.slug,category:b.category,reason:e.message.slice(0,300),errors:[...errors]})}
   save()
  }
  await page.close()
 }
 await Promise.all(Array.from({length:Number(process.env.AUDIT_WORKERS)||4},worker))
}finally{await browser.close();save()}
console.log({blocks:blocks.length,views,categories:categories.length,failures:failures.length})
if(failures.length)process.exitCode=1
