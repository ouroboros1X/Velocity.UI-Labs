import ts from "typescript"
import fs from "node:fs"
import path from "node:path"
import {createRequire} from "node:module"
const require=createRequire(import.meta.url), root=process.cwd()
const read=p=>fs.readFileSync(p,"utf8"), json=p=>JSON.parse(read(p))
const packages=json("package.json").dependencies
const packed=fs.existsSync("packages/velocity-ui-labs/registry.json")?new Map(json("packages/velocity-ui-labs/registry.json").entries.map(e=>[e.id,e])):new Map()
fs.mkdirSync("public/examples/setup",{recursive:true})
for(const file of ["globals.css","typeset.css"])fs.writeFileSync("public/examples/setup/"+file+".txt",read("app/"+file))
const catalog={}
new Function("exports","require",ts.transpile(read("app/catalog.ts"),{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020,esModuleInterop:true}))(catalog,id=>require(id.replace("@/",root+"/")))
const resolve=(file,id)=>{
  if(!id.startsWith("@/")&&!id.startsWith(".")) return null
  const base=id.startsWith("@/")?id.slice(2):path.normalize(path.join(path.dirname(file),id))
  return [base,base+".tsx",base+".ts",base+".css",base+"/index.tsx",base+"/index.ts"].find(p=>fs.existsSync(p)&&fs.statSync(p).isFile())??null
}
const cache=new Map()
function parse(file){
 if(cache.has(file))return cache.get(file)
 const source=read(file), tree=ts.createSourceFile(file,source,ts.ScriptTarget.Latest,true,file.endsWith("tsx")?ts.ScriptKind.TSX:ts.ScriptKind.TS)
 const api=[], elements=[], attributes=[], texts=[], imports=[], events=[], responsive=[], tokens=[]
 const has=(n,k)=>n.modifiers?.some(m=>m.kind===k)
 const exported=new Set()
 const fieldsOf=members=>[...members].filter(m=>ts.isPropertySignature(m)&&m.name&&m.type).map(m=>({name:m.name.getText(tree),type:m.type.getText(tree),required:!m.questionToken,default:"—"}))
 for(const n of tree.statements){
  if(ts.isExportDeclaration(n)&&!n.moduleSpecifier&&n.exportClause&&ts.isNamedExports(n.exportClause))
   for(const e of n.exportClause.elements)exported.add((e.propertyName??e.name).text)
  if(ts.isExportAssignment(n)&&ts.isIdentifier(n.expression))exported.add(n.expression.text)
 }
 const isPublic=n=>has(n,ts.SyntaxKind.ExportKeyword)||(n.name&&exported.has(n.name.text))
 function visit(n){
  if(ts.isImportDeclaration(n)&&ts.isStringLiteral(n.moduleSpecifier)){
   const id=n.moduleSpecifier.text, target=resolve(file,id)
   if(target&&!target.endsWith(".css")&&n.importClause&&!n.importClause.isTypeOnly){
    const b=n.importClause.namedBindings
    imports.push({file:target,names:b&&ts.isNamedImports(b)?b.elements.map(e=>(e.propertyName??e.name).text):[],locals:b&&ts.isNamedImports(b)?b.elements.map(e=>e.name.text):n.importClause.name?[n.importClause.name.text]:[],default:!!n.importClause.name})
   }
  }
  if(ts.isJsxOpeningElement(n)||ts.isJsxSelfClosingElement(n)){
   const name=n.tagName.getText(tree)
   if(!elements.includes(name)&&!/^[a-z]/.test(name))elements.push(name)
   for(const a of n.attributes.properties) if(ts.isJsxAttribute(a)&&/^(on[A-Z]|default|value|disabled|required|checked|variant|size|type|aria-label)/.test(a.name.getText(tree))) {
    const v=a.initializer?.getText(tree)??"true"
    if(v.length<100)attributes.push(name+" "+a.name.getText(tree)+"="+v)
    if(/^on[A-Z]/.test(a.name.getText(tree))&&v.length<500)events.push(name+" "+a.name.getText(tree)+"="+v)
   }
  }
  if(ts.isStringLiteralLike(n)||ts.isTemplateHead(n)||ts.isTemplateMiddle(n)||ts.isTemplateTail(n)){
   for(const token of n.text.split(/\s+/)){
    if(/^(?:sm|md|lg|xl|2xl|@\w+):/.test(token)&&token.length<100&&!responsive.includes(token))responsive.push(token)
    for(const match of token.matchAll(/var\(--[\w-]+\)/g))if(!tokens.includes(match[0]))tokens.push(match[0])
   }
  }
  if(ts.isJsxText(n)){const v=n.text.replace(/\s+/g," ").trim();if(v&&v.length<100&&!texts.includes(v))texts.push(v)}
  ts.forEachChild(n,visit)
 }
 visit(tree)
 for(const n of tree.statements){
  if((ts.isInterfaceDeclaration(n)||ts.isTypeAliasDeclaration(n))&&isPublic(n)){
   const members=ts.isInterfaceDeclaration(n)?n.members:ts.isTypeLiteralNode(n.type)?n.type.members:[]
   api.push({name:n.name.text,kind:"type",signature:n.getText(tree),fields:fieldsOf(members)})
  }
  if(ts.isFunctionDeclaration(n)&&isPublic(n)){
   const p=n.parameters[0], name=n.name?.text??"default"
   const fields=[]
   if(p&&ts.isObjectBindingPattern(p.name))for(const e of p.name.elements){
    if(e.dotDotDotToken)continue
    const prop=e.propertyName?.getText(tree)??e.name.getText(tree)
    const type=n.parameters[0]?.type
    const localType=type&&ts.isTypeReferenceNode(type)?tree.statements.find(s=>(ts.isInterfaceDeclaration(s)||ts.isTypeAliasDeclaration(s))&&s.name.text===type.typeName.getText(tree)):null
    const members=type&&ts.isTypeLiteralNode(type)?type.members:localType&&ts.isInterfaceDeclaration(localType)?localType.members:localType&&ts.isTypeAliasDeclaration(localType)&&ts.isTypeLiteralNode(localType.type)?localType.type.members:[]
    const member=members.find(m=>m.name?.getText(tree)===prop)
    fields.push({name:prop,type:member?.type?.getText(tree)??"See parameter type",required:member?!member.questionToken:null,default:e.initializer?.getText(tree)??"—"})
   }
   api.push({name,defaultExport:!!has(n,ts.SyntaxKind.DefaultKeyword)||exported.has(name)&&tree.statements.some(s=>ts.isExportAssignment(s)&&s.expression.getText(tree)===name),kind:"function",signature:(n.typeParameters?.length?"<"+n.typeParameters.map(x=>x.getText(tree)).join(", ")+">":"")+"("+n.parameters.map(x=>x.getText(tree)).join(", ")+")"+(n.type?": "+n.type.getText(tree):""),fields})
  }
  if(ts.isVariableStatement(n))for(const d of n.declarationList.declarations){
   if(!has(n,ts.SyntaxKind.ExportKeyword)&&!exported.has(d.name.getText(tree)))continue
   const init=d.initializer
   api.push({name:d.name.getText(tree),kind:"export",signature:d.type?.getText(tree)??(init&&ts.isArrowFunction(init)?init.getText(tree).split("=>")[0]:"See source declaration")})
  }
 }
 for(const fn of api.filter(x=>x.kind==="function")){
  for(const type of api.filter(x=>x.kind==="type"&&fn.signature.includes(x.name))){
   if(!type.fields)continue
   for(const field of type.fields){
    const match=fn.fields.find(x=>x.name===field.name)
    if(match&&match.default!=="—")field.default=match.default
   }
  }
 }
 const result={api,elements,texts,attributes,imports,tree,events,responsive,tokens}
 cache.set(file,result);return result
}
const docs=[], families=[]
for(const family of catalog.catalog){
 const variants=[]
 for(const item of family.examples){
  const manifestPath="public/examples/"+item.slug+".json"
  const manifest=fs.existsSync(manifestPath)?json(manifestPath):null
  const main=manifest?.pages[0]?.path
  const info=main?parse(main):null
  const apiFiles=info?[{file:main,names:null},...info.imports]:[]
  const interfaces=[]
  for(const entry of apiFiles){
   const all=parse(entry.file).api
   const used=all.filter(x=>!entry.names||entry.names.includes(x.name)||entry.default&&x.defaultExport)
   const referenced=all.filter(x=>x.kind==="type"&&used.some(u=>u.signature.includes(x.name)))
   const a=[...used,...referenced.filter(x=>!used.includes(x))]
   if(a.length)interfaces.push({file:entry.file,exports:a})
  }
  const binding=manifest?.entry==="default"?"Demo":"{ "+manifest?.entry+" as Demo }"
  const props=item.extension?{title:item.name,...catalog.initialProps(item)}:item.variants?{variant:item.variants[0]}:{}
  const attrs=Object.entries(props).map(([k,v])=>" "+k+"={"+JSON.stringify(v)+"}").join("")
  const usage=main?'"use client"\n\nimport '+binding+' from "@/'+main.replace(/\.tsx?$/,"")+'"\n\nexport default function Example() {\n  return <Demo'+attrs+' />\n}':null
  const relevant=info?[info,...info.imports.map(x=>parse(x.file))]:[]
  const facts=key=>[...new Set(relevant.flatMap(x=>x[key]))].slice(0,24)
  const dependencies=manifest?.dependencies??[]
  const install=dependencies.length?"npm install "+dependencies.map(d=>packages[d]?d+"@"+packages[d]:d).join(" "):""
  const parts=info?info.imports.filter(x=>x.locals.some(n=>info.elements.some(e=>e===n||e.startsWith(n+".")))).map(x=>({names:x.locals.filter(n=>info.elements.some(e=>e===n||e.startsWith(n+"."))),file:x.file})):[]
  const sourceFacts=main?[main,...(info?.imports.map(x=>x.file)??[])].flatMap(file=>{
   const source=read(file), facts=[]
   for(const [pattern,label] of [[/\buseState\s*[(<]/,"Local React state"],[/\buseEffect\s*\(/,"React effects"],[/\b(?:createPortal|\.Portal)\b/,"Portals"],[/\b(?:window|document|navigator)\./,"Browser APIs"],[/\b(?:setTimeout|setInterval)\s*\(/,"Timers"],[/\b(?:motion\.|useMotionValue|animate\()/,"Motion animation"],[/prefers-reduced-motion|useReducedMotion|motion-reduce/,"Reduced-motion handling"],[/\b(?:onSubmit|handleSubmit)\b/,"Form submission handler"]]){
    if(pattern.test(source))facts.push(label)
   }
   return facts.length?[{file,facts}]:[]
  }):[]
  const candidate=packed.get(item.slug)
  variants.push({id:item.slug,route:catalog.hrefFor(item.slug),label:catalog.variantName(item.slug)??item.name,description:item.description??null,source:main??null,entry:manifest?.entry??null,dependencies,install,parts,sourceFacts,packageInfo:candidate?{importPath:candidate.importPath,usage:candidate.examples[0].usage,version:"0.1.0",purpose:candidate.description,guidance:candidate.guidance}:null,files:manifest?.pages.map(({path,url})=>({path,url}))??[],interfaces,elements:info?.elements.slice(0,32)??[],sampleText:info?.texts.slice(0,12)??[],attributes:info?.attributes.slice(0,24)??[],events:facts("events"),responsive:facts("responsive"),tokens:facts("tokens"),usage,url:item.url??null,external:!!item.thumbnail,options:item.variants??[],control:item.control??null})
 }
 families.push({id:family.slug,name:family.name,category:family.category,block:!!family.block,route:catalog.hrefFor(family.slug),variants})
}
fs.mkdirSync("content/docs",{recursive:true})
// Split pages to keep the navigation index small.
for(const family of families)fs.writeFileSync("content/docs/"+family.id+".json",JSON.stringify(family,null,2)+"\n")
fs.writeFileSync("content/docs/index.json",JSON.stringify(families.map(({id,name,category,block,route,variants})=>({id,name,category,block,route,variants:variants.map(({id,label})=>({id,label}))})),null,2)+"\n")
console.log("Documentation inventory",families.filter(x=>!x.block).length,"components",families.filter(x=>x.block).length,"blocks")
