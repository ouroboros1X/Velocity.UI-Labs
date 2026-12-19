import assert from "node:assert/strict"
const button=(p,name)=>p.getByRole("button",{name,exact:true})
const click=(p,name)=>button(p,name).click()
const key=(p,k)=>p.keyboard.press(k)
const visible=(p,name)=>p.getByText(name,{exact:true}).first().waitFor()
const hidden=el=>el.waitFor({state:"hidden"})
const pressed=async(el,value)=>assert.equal(await el.getAttribute("aria-pressed"),String(value))
export const checks={
  async animatedchart(p,m){
    assert.equal(await m.locator("circle").count(),4)
    assert.equal(await m.locator("path").last().evaluate(el=>getComputedStyle(el).animationName),"none")
    await p.emulateMedia({reducedMotion:"no-preference"})
    assert.equal(await m.locator("path").last().evaluate(el=>getComputedStyle(el).animationName),"vui-chart-draw")
    await p.emulateMedia({reducedMotion:"reduce"})
  },
  async badge(p){await click(p,"Flip event badge");await pressed(button(p,"Flip event badge"),true);await key(p,"Enter");await pressed(button(p,"Flip event badge"),false)},
  async accordion(p){await click(p,"Delivery");await visible(p,"Three days");await key(p,"ArrowDown");await key(p,"Enter");await visible(p,"Within 30 days");await hidden(p.getByText("Three days"))},
  async alert(p){await click(p,"Dismiss alert");await hidden(p.getByText("Sync complete"))},
  async animatedcard(p,m){await button(p,"Card deck").focus();await key(p,"Enter");assert.equal(await m.getByRole("status").innerText(),"Slate")},
  async "status-badge"(p,m){await visible(p,"In progress");assert.equal(await m.locator("svg").evaluate(el=>getComputedStyle(el).animationName),"none")},
  async button(p,m,logs){assert(await button(p,"Working").isDisabled());await click(p,"Save note");await p.waitForTimeout(30);assert(logs.includes("Saved"))},
  async card(p,m){assert.equal(await m.locator("article").count(),2);assert.equal(await m.getByRole("link").getAttribute("href"),"#plans");assert.equal(await m.getByRole("progressbar").getAttribute("value"),"30")},
  async login(p,m,logs){
    await click(p,"Sign in");assert(await m.locator("input:invalid").count())
    await p.getByLabel("Email").fill("reader@example.org");await p.getByLabel("Password").fill("example");await click(p,"Sign in")
    await p.waitForTimeout(40);assert(logs.includes("Submitted"))
  },
  async animateddrawer(p){await click(p,"Open panel");await p.getByRole("dialog").waitFor();await p.getByLabel("Weekly summary").check();await key(p,"Escape");await hidden(p.getByRole("dialog"))},
  async feedback(p){await p.getByLabel("Good").focus();await key(p,"Space");await p.getByLabel("Comment").fill("Clear");await click(p,"Send feedback");await visible(p,"Thanks for your feedback.")},
  async imagepreview(p){await click(p,"Open Forest");await click(p,"Zoom in");await pressed(button(p,"Zoom out"),true);await key(p,"ArrowRight");await visible(p,"Dune · 2 of 2");await key(p,"Escape");await hidden(p.getByRole("dialog"))},
  async kanban(p){await p.getByLabel("Move Review").selectOption("b");await p.getByRole("region",{name:/Done/}).getByText("Review",{exact:true}).waitFor()},
  async "multiple-selector"(p){await p.getByRole("combobox").fill("Type");await key(p,"Enter");await button(p,"Remove TypeScript").waitFor();await p.getByRole("combobox").fill("New");await key(p,"Enter");await click(p,"Remove New");await hidden(button(p,"Remove New"))},
  async profile(p,m,logs){await click(p,"Open profile for Robin");await key(p,"ArrowDown");await key(p,"Enter");await hidden(p.getByRole("menu"));assert(logs.some(x=>x.includes("selected")))},
  async spinner(p,m){await visible(p,"Updating");assert.equal(await m.locator("svg").evaluate(el=>el.getBoundingClientRect().width),36)},
  async "toast-stack"(p){await click(p,"Dismiss File saved");await hidden(p.getByText("File saved"));await visible(p,"Syncing")},
}

for(const id of ["line","bar","area","candlestick","composed","pie","price","radar","radial","market","depth","histogram","indicators","portfolio","stat-cards","calendar","cohort","data","order-book"]){
  checks[id]=async (p,m)=>{
    if(id==="data")await p.waitForTimeout(1300)
    const plot=m.locator("svg").filter({visible:true})
    const rects=await plot.evaluateAll(els=>els.map(el=>el.getBoundingClientRect().width))
    if(id==="order-book" || id==="calendar" || id==="cohort"){
      assert((await m.innerText()).length>10)
      assert(await m.locator("div,rect,button,li").count()>10)
    }else {
      await p.waitForFunction(()=>[...document.querySelectorAll("main svg")].some(el=>el.getBoundingClientRect().width>45 && el.querySelector("path,rect,line,circle,polygon")),null,{timeout:3000})
      await plot.first().hover({force:true})
    }
  }
}

Object.assign(checks,{
 async "order-book"(p,m){assert.equal(await m.locator("ul").count(),2);for(const list of await m.locator("ul").all())assert(await list.locator("li").count()>1);await m.getByText(/spread /).waitFor();await m.locator("li").first().hover()},
 async "vx-range-calendar"(p,m){const days=m.locator("td button");await days.nth(10).click();await days.nth(14).click();assert.equal(await m.locator('[data-range-middle=true]').count(),3)},
 async "shadcn-data-table"(p,m){await click(p,"Next");await visible(p,"Delta");await m.getByRole("searchbox").fill("alp");await visible(p,"Alpha");await m.getByLabel("Select row Alpha").check();await visible(p,"1 selected · 1 results")},
 async "ace-tabs"(p,m){await m.getByRole("tab").first().focus();await key(p,"ArrowRight");await visible(p,"Recent changes")},
 async "ace-animated-tooltip"(p){await button(p,"Overview").focus();await p.getByRole("tooltip").waitFor();await key(p,"Escape");await hidden(p.getByRole("tooltip"))},
 async "ace-tooltip-card"(p){await button(p,"More info").hover();await p.getByRole("tooltip").waitFor();await key(p,"Escape");await hidden(p.getByRole("tooltip"))},
 async "ace-animated-modal"(p){await click(p,"Review");await visible(p,"Three edits");await key(p,"Escape");await hidden(p.getByRole("dialog"));await p.waitForFunction(()=>document.activeElement?.textContent==="Review",null,{timeout:2500})},
 async "ace-cards-free"(p,m){await m.locator("summary").last().click();await visible(p,"Recent changes")},
 async "ace-carousel"(p){assert(await button(p,"Previous slide").isDisabled());await click(p,"Next slide");await p.locator("main [aria-live]").filter({hasText:"Recent changes"}).waitFor();assert(await button(p,"Next slide").isDisabled())},
 async "ace-apple-cards-carousel"(p){await click(p,"History");await p.getByRole("dialog").filter({hasText:"Recent changes"}).waitFor();await key(p,"Escape");await hidden(p.getByRole("dialog"))},
 async "ace-stateful-button"(p){await click(p,"Run");await button(p,"Done").waitFor()},
 async "ace-tailwindcss-buttons"(p,m,logs){await click(p,"Preview");await p.waitForTimeout(30);assert(logs.includes("Previewed"))},
 async "ace-signup-form"(p,m){await click(p,"Create account");assert.equal(await m.locator(":invalid").count()>=3,true);for(const [name,value] of Object.entries({name:"Alex",email:"alex@example.org",password:"sample123"}))await m.locator('input[name='+name+']').fill(value);await click(p,"Create account");await visible(p,"Registration submitted")},
 async "ace-loader"(p,m){assert.equal(await m.getByRole("status").evaluate(el=>getComputedStyle(el).animationName),"none")},
 async "shadcn-toast"(p){await click(p,"Notify");await visible(p,"Updated");await click(p,"Dismiss Updated");await hidden(p.getByText("Updated"))},
 async "ace-navbar-menu"(p){await click(p,"Work");await visible(p,"Projects");await key(p,"Escape");await hidden(p.getByText("Projects"))},
 async "ace-floating-navbar"(p,m){await p.evaluate(()=>scrollTo(0,160));await p.waitForFunction(()=>document.querySelector("nav").getBoundingClientRect().bottom<0);await p.evaluate(()=>scrollTo(0,0));await p.waitForFunction(()=>document.querySelector("nav").getBoundingClientRect().top>=0)},
 async "ace-resizable-navbar"(p,m){await p.setViewportSize({width:390,height:740});await click(p,"Menu");await visible(p,"Projects");await p.setViewportSize({width:1280,height:800})},
 async "ace-sidebar"(p){await click(p,"Collapse");await hidden(p.getByText("Projects"));await click(p,"Expand");await visible(p,"Projects")},
 async "vx-holo-card"(p,m){await m.getByRole("slider").focus();await key(p,"ArrowRight");assert.equal(await m.getByRole("slider").inputValue(),"51")}
})
for(const id of ["ace-wobble-card","ace-3d-card-effect"]){
 checks[id]=async(p,m)=>{
   const el=m.locator(":scope > *").first()
   const before=await el.evaluate(e=>e.style.transform)
   await p.emulateMedia({reducedMotion:"no-preference"})
   await el.hover({position:{x:10,y:10}})
   await p.waitForTimeout(50)
   assert.notEqual(await el.evaluate(e=>e.style.transform),before)
   await p.emulateMedia({reducedMotion:"reduce"})
 }
}
const fillFile=async m=>m.locator('input[type=file]').setInputFiles({name:"sample.txt",mimeType:"text/plain",buffer:Buffer.from("abc")})
Object.assign(checks,{
 async "vx-checkbox-button-group"(p,m){const el=m.getByLabel("Design");await el.check();assert(await el.isChecked())},
 async "vx-list-box"(p,m){const el=m.getByRole("listbox");await el.selectOption("Design");await el.focus();await key(p,"ArrowDown");assert.equal(await el.inputValue(),"Research")},
 async "vx-list-view"(p,m){await m.getByLabel("Design").check();await m.getByRole("searchbox").fill("Research");await hidden(m.getByText("Design"));await visible(p,"1 selected")},
 async "shadcn-questionnaire"(p,m){await m.getByLabel("Design").check();await key(p,"ArrowDown");assert(await m.getByLabel("Research").isChecked())},
 async "vx-tag-group"(p,m){await click(p,"Remove Design");await click(p,"Restore Design");await button(p,"Remove Design").waitFor()},
 async "vx-time-field"(p,m){await m.locator("input").fill("13:45");assert.equal(await m.locator("input").inputValue(),"13:45")},
 async "vx-color-area"(p,m){await m.getByLabel("Brightness").focus();await key(p,"ArrowRight");await visible(p,"50% · 76%")},
 async "vx-color-field"(p,m){await m.getByRole("textbox").fill("#123");await m.getByRole("alert").waitFor();await m.getByRole("textbox").fill("#123456");await hidden(m.getByRole("alert"))},
 async "vx-color-slider"(p,m){await m.getByRole("slider").focus();await key(p,"ArrowRight");await visible(p,"1°")},
 async "vx-color-swatch-picker"(p){await click(p,"#993355");await pressed(button(p,"#993355"),true)},
 async "vx-emoji-picker"(p,m){await m.getByRole("searchbox").fill("Wave");await click(p,"Wave");assert.equal(await m.locator("output").innerText(),"🌊")},
 async "vx-form"(p,m){await click(p,"Submit");assert(await m.locator("input:invalid").count());await m.getByRole("textbox").fill("qa@example.org");await m.getByRole("checkbox").check();await click(p,"Submit");await visible(p,"Submitted")},
 async "vx-drop-zone"(p,m){await fillFile(m);await click(p,"Remove sample.txt");await hidden(button(p,"Remove sample.txt"))},
 async "ace-file-upload"(p,m){await fillFile(m);await visible(p,"3 bytes");await click(p,"Upload");await button(p,"Uploaded").waitFor()},
 async "vx-toolbar"(p,m){await click(p,"Bold");await pressed(button(p,"Bold"),true);assert.equal(await m.getByText("Sample text").evaluate(e=>getComputedStyle(e).fontWeight),"700")},
 async "vx-markdown"(p,m){assert.equal(await m.locator("strong").innerText(),"Important");assert.equal(await m.locator("em").innerText(),"today")},
 async "vx-rich-text-editor"(p,m){await m.locator("textarea").selectText();await click(p,"Bold");assert.equal(await m.locator("strong").innerText(),"Draft")},
 async "vx-stepper"(p,m){await click(p,"Next");assert.equal(await m.locator("[aria-current]").innerText(),"Review")},
 async "vx-link"(p,m){assert.equal(await m.getByRole("link").getAttribute("target"),"_blank")},
 async "vx-floating-toc"(p,m){assert.equal(await m.getByRole("link").getAttribute("href"),"#intro")},
 async "vx-navbar"(p,m){await click(p,"Products");await visible(p,"Reports");await click(p,"Products");await hidden(p.getByText("Reports"))},
 async "vx-timeline"(p,m){await m.locator("summary").click();await visible(p,"Initial preview")},
 async "vx-map"(p,m){await click(p,"East");await visible(p,"Library")},
 async "shadcn-typography"(p,m){assert.equal(await m.locator("blockquote").innerText(),"Notes from the valley")},
 async "shadcn-code-block"(p,m){await p.context().grantPermissions(["clipboard-read","clipboard-write"]);await click(p,"Copy");await visible(p,"Copied");assert.equal(await p.evaluate(()=>navigator.clipboard.readText()),"const x = 1")},
 async "ace-code-block"(p,m){await click(p,"b.ts");await visible(p,"const b = 2")}
})
Object.assign(checks,{
 async "vx-dashboard"(p,m){await m.getByLabel("Review").check();await visible(p,"1 of 2 complete");await m.getByLabel("Hide completed").check();await hidden(m.getByLabel("Review"))},
 async "vx-agenda"(p,m){await m.getByLabel("Review").check();await click(p,"Tuesday");await visible(p,"Standup");await click(p,"Monday");assert(await m.getByLabel("Review").isChecked())},
 async "vx-teams"(p,m){await m.getByRole("searchbox").fill("Design");await visible(p,"1 members");await m.locator("summary").click();await m.getByText(/Product lead/).first().waitFor()},
 async "vx-permissions"(p,m){await m.getByRole("textbox").fill("qa@example.org");await click(p,"Add member");await m.locator("select").selectOption("Editor");assert.equal(await m.locator("select").inputValue(),"Editor")},
 async "vx-crm"(p,m){await m.locator("summary").click();await m.getByLabel("Stage").selectOption("Won");await visible(p,"Ridge · Won")},
 async "vx-notifications"(p,m){await click(p,"Mark read");await visible(p,"0 unread");await m.getByLabel("Unread only").check();await hidden(button(p,"Mark unread"))},
 async "vx-mail"(p,m){await m.locator("summary").click();await click(p,"Archive");await hidden(m.locator("summary"));await click(p,"Archived");await visible(p,"Updates")},
 async "vx-chat"(p,m){await m.getByRole("textbox").fill("Hi");await click(p,"Send");await visible(p,"Received");await click(p,"Eli");await visible(p,"Ready")},
 async "vx-navigation"(p,m){await m.getByRole("searchbox").fill("X");await hidden(m.getByRole("link"));await click(p,"Navigation");await hidden(m.getByRole("searchbox"))},
 async "vx-playgrounds"(p,m){await m.getByRole("textbox").fill("Sample");assert((await m.locator("pre").innerText()).includes("Sample"));assert(await button(p,"Run").isEnabled())},
 async "vx-onboarding"(p,m){await m.getByRole("textbox").fill("Test");await click(p,"Continue");await click(p,"Continue");await click(p,"Finish");await visible(p,"Setup submitted")},
 async "vx-profile"(p,m){await m.getByRole("textbox").fill("Avery");await click(p,"Save changes");await visible(p,"Changes saved")},
 async "vx-authentication"(p,m){await click(p,"Recovery");await m.getByLabel("Email").fill("qa@example.org");await click(p,"Request code");await m.getByLabel("Code").waitFor()},
 async "vx-scrolling-banners"(p){await click(p,"Next");await visible(p,"Summer collection");await click(p,"Pause");await button(p,"Resume").waitFor()},
 async "vx-booking"(p){await click(p,"09:00");await click(p,"Book");await visible(p,"Reserved 09:00");await click(p,"Reschedule");await button(p,"12:30").waitFor()},
 async "vx-cookie-consents"(p,m){await m.getByLabel("Analytics").check();await click(p,"Save preferences");assert.equal(await m.locator("output").innerText(),"Analytics")},
 async "vx-faqs"(p,m){await m.getByRole("searchbox").fill("Cost");assert.equal(await m.locator("summary").count(),1);await m.locator("summary").click();assert((await m.innerText()).includes("Free"))},
 async "vx-features"(p,m){await click(p,"Track");await m.getByLabel("Track progress").check();assert(await m.getByRole("checkbox").isChecked())},
 async "vx-hero-sections"(p,m){await m.getByLabel("Email").fill("qa@example.org");await click(p,"Request access");await visible(p,"Request submitted")},
 async "vx-product-list"(p,m){await m.getByLabel("Maximum price").fill("10");await hidden(button(p,"Add Book"));await click(p,"Add Pen");await visible(p,"1 items · 8.00")},
 async "vx-product-view"(p,m){await m.getByLabel("Finish").selectOption("Ink");await click(p,"Increase Cap");await button(p,"Add · 30.00").waitFor()},
 async "vx-checkouts"(p,m){await click(p,"Increase Print");await m.getByRole("checkbox").check();await visible(p,"Total 44.00")},
 async "vx-orders"(p){await click(p,"Save order");await click(p,"Increase Print");await visible(p,"Order 1 · 20.00")},
 async "vx-pricing-comparison"(p,m){await m.getByRole("checkbox").check();await visible(p,"50 / year")},
 async "vx-billing"(p,m){await m.getByLabel("Plan").selectOption("1");await visible(p,"Next bill 8.00")},
 async "vx-finances"(p,m){await m.locator("select").selectOption("Income");await visible(p,"Spending 0.00")},
 async "vx-reviews"(p,m){await m.getByRole("textbox").fill("Helpful");await click(p,"Submit review");await visible(p,"5 / 5 · Helpful")}
})
for(const slug of "aurora-background background-beams background-beams-with-collision background-boxes background-cubes-grid background-gradient background-lines background-ripple-effect cloud-shader dither-shader dotted-glow-background glowing-stars-effect google-gemini-effect background-gradient-animation grid-and-dot-backgrounds lamp-effect meteors noise-background shooting-stars-and-stars-background sparkles spotlight-new spotlight vortex wavy-background".split(" ")){
 checks["ace-"+slug]=async(p,m)=>{
 const canvas=m.locator("canvas")
 const pixels=()=>canvas.evaluate(el=>{
   const data=el.getContext("2d").getImageData(0,0,el.width,el.height).data
   let sum=0
   for(let i=3;i<data.length;i+=4)sum+=data[i]
   return sum
 })
 const initial=await pixels()
 assert(initial>0)
 await p.waitForTimeout(40)
 assert.equal(await pixels(),initial)
 if(["background-gradient","background-boxes","background-cubes-grid","dotted-glow-background","grid-and-dot-backgrounds","spotlight"].includes(slug)){
   await m.locator("div").first().hover({position:{x:15,y:16}})
   assert.notEqual(await pixels(),initial)
 }else if(slug!=="lamp-effect"){
   await p.emulateMedia({reducedMotion:"no-preference"})
   if(slug==="background-ripple-effect")await m.locator("div").first().click()
   await p.waitForTimeout(110)
   const drawn=await canvas.evaluate(el=>el.toDataURL())
   await p.waitForTimeout(90)
   assert((await canvas.evaluate(el=>el.toDataURL()))!==drawn,"Expected canvas motion")
   await p.emulateMedia({reducedMotion:"reduce"})
 }
 }
}
checks.aurora=async(p,m)=>{await click(p,"Pause");await button(p,"Play").waitFor();await m.locator("input").fill("#ff1133");assert.equal(await m.locator("input").inputValue(),"#ff1133")}
for(const slug of ["flip-words","container-text-flip","layout-text-flip","text-flipping-board"]){
 checks["ace-"+slug]=async(p,m)=>{
   assert.equal(await m.textContent(),"Build")
   await p.emulateMedia({reducedMotion:"no-preference"})
   await p.waitForFunction(()=>document.querySelector("main")?.textContent==="Test",null,{timeout:4000})
   await p.emulateMedia({reducedMotion:"reduce"})
 }
}
for(const id of ["ace-typewriter-effect","ace-encrypted-text","ace-text-generate-effect","ace-colourful-text","vx-text-shimmer","ace-squiggly-text","ace-hero-highlight","ace-text-hover-effect","ace-canvas-text"]){
 checks[id]=async(p,m)=>{
   assert((await m.textContent()).includes("Velocity"))
   assert.equal(await m.evaluate(el=>el.getAnimations({subtree:true}).length),0)
   if(id==="ace-canvas-text")assert(await m.locator("canvas").evaluate(el=>el.getContext("2d").getImageData(0,0,el.width,el.height).data.some(x=>x)))
   if(id==="ace-text-hover-effect"){const el=m.locator("span");const old=await el.getAttribute("style");await el.hover();await p.waitForTimeout(40);assert.notEqual(await el.getAttribute("style"),old)}
 }
}
Object.assign(checks,{
 async "ace-terminal"(p,m){assert((await m.innerText()).includes("Ready"))},
 async "ace-pointer-highlight"(p,m){assert((await m.innerText()).includes("Editor"))},
 async "ace-text-reveal-card"(p,m){await m.getByRole("slider").focus();await key(p,"ArrowRight");assert.equal(await m.getByRole("slider").inputValue(),"51")},
 async "ace-container-cover"(p,m){await m.locator("span").hover();assert.equal(await m.evaluate(el=>el.getAnimations({subtree:true}).length),0)},
 async "ace-placeholders-and-vanish-input"(p,m,logs){await m.getByRole("textbox").fill("Query");await key(p,"Enter");assert.equal(await m.getByRole("textbox").inputValue(),"");assert(logs.includes("Sent"))},
 async "ace-gooey-input"(p,m,logs){await click(p,"Open search");await m.getByRole("textbox").fill("Travel");await key(p,"Enter");await p.waitForTimeout(50);assert(logs.includes("Travel"));await key(p,"Escape");await button(p,"Open search").waitFor()},
 async "ace-multi-step-loader"(p,m){await m.locator('[aria-current="step"]').filter({hasText:"Ready"}).waitFor()},
 async "ace-keyboard"(p,m,logs){await p.keyboard.down("a");assert.equal(await button(p,"a").getAttribute("data-variant"),"default");await p.keyboard.up("a");await click(p,"b");assert(logs.includes("b"))}
})
