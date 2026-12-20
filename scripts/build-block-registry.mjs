import fs from "node:fs"
const read = file => fs.readFileSync(file,"utf8")
const json = file => JSON.parse(read(file))
const write = (file,value) => fs.writeFileSync(file,JSON.stringify(value,null,2)+"\n")
const blocks = [...json("content/block-catalog.json").blocks,...json("content/extensions.json").filter(x=>x.block)]
const resources = new Map()
for(const {slug:name,name:title,description} of blocks) {
  const {pages,dependencies} = json("public/examples/"+name+".json")
  const files = pages.map(({path})=>({path,target:path,type:"registry:block",content:read(path)}))
  if(files.some(f=>f.content.includes("/velocity-nav.svg"))) {
    const path="public/velocity-nav.svg"
    files.push({path,target:path,type:"registry:file",content:read(path)})
  }
  const item={name,title,description,type:"registry:block",dependencies,registryDependencies:[],files}
  write("public/r/"+name+".json",item)
  resources.set(name,{...item,files:files.map(({content,...rest})=>rest)})
}
for(const path of ["registry.json","public/r/registry.json"]){
  const registry=json(path)
  const items=new Map(registry.items.map(x=>[x.name,x]))
  for(const [name,item] of resources) items.set(name,item)
  write(path,{...registry,items:[...items.values()]})
}
console.log("Generated",resources.size,"block resources")
