import fs from "node:fs"
const read=p=>fs.readFileSync(p,"utf8")
const write=(p,v)=>fs.writeFileSync(p,JSON.stringify(v,null,2)+"\n")
const entries=[
 ["hover-border-gradient","Hover Border Gradient","Interactive pill button with a pointer-following border highlight."],
 ["text-hover-effect","Text Hover Effect","Outlined typography with a pointer-responsive color reveal."],
 ["sparkles","Sparkles","Responsive text accent with a high-density animated particle canvas."]
]
for(const [name,title,description] of entries){
 const path="components/velocity/"+name+".tsx"
 const item={name,title,description,type:"registry:ui",dependencies:[],registryDependencies:[],files:[{path,type:"registry:ui",content:read(path)}]}
 write("public/r/"+name+".json",item)
 for(const file of ["registry.json","public/r/registry.json"]){
  const registry=JSON.parse(read(file)), entry={...item,files:[{path,type:"registry:ui"}]}
  const index=registry.items.findIndex(x=>x.name===name)
  if(index<0)registry.items.push(entry);else registry.items[index]=entry
  write(file,registry)
 }
}
