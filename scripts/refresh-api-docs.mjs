// Explicit maintenance command. Preparation never overwrites authored docs.
import ts from "typescript"
import fs from "node:fs"
import path from "node:path"
const pkg=path.resolve("packages/velocity-ui-labs"), entries=JSON.parse(fs.readFileSync(path.join(pkg,"entries.json"),"utf8"))
const program=ts.createProgram(entries.map(e=>path.join(pkg,"dist",e.path+".d.ts")),{
 module:ts.ModuleKind.NodeNext,moduleResolution:ts.ModuleResolutionKind.NodeNext,skipLibCheck:true,strict:true
})
const checker=program.getTypeChecker()
for(const e of entries){
 if(process.argv.includes("--new")&&!e.replacement&&!e.chartPort) continue
 const sf=program.getSourceFile(path.join(pkg,"dist",e.path+".d.ts"))
 if(!sf)throw Error("Missing declaration "+e.id)
 const module=checker.getSymbolAtLocation(sf)
 const symbols=checker.getExportsOfModule(module)
 const props=[]
 for(const name of e.exports){
  let symbol=symbols.find(s=>s.name===name)
  if(!symbol)throw Error("Missing export "+e.id+" "+name)
  if(symbol.flags&ts.SymbolFlags.Alias)symbol=checker.getAliasedSymbol(symbol)
  const declaration=symbol.valueDeclaration??symbol.declarations?.[0]
  if(!declaration)continue
  const type=checker.getTypeOfSymbolAtLocation(symbol,declaration)
  const call=type.getCallSignatures()[0]
  if(!call)continue
  const param=call.parameters[0]
  const paramType=param?checker.getTypeOfSymbolAtLocation(param,declaration):null
  const sourcePath=declaration.getSourceFile().fileName.replace("/dist/","/src/").replace(/\.d\.ts$/, ".tsx")
  const defaults=new Map()
  if(fs.existsSync(sourcePath)){
   const source=ts.createSourceFile(sourcePath,fs.readFileSync(sourcePath,"utf8"),ts.ScriptTarget.Latest,true)
   const fn=source.statements.find(n=>ts.isFunctionDeclaration(n)&&n.name?.text===name)
   const parameter=fn?.parameters[0]?.name
   if(parameter&&ts.isObjectBindingPattern(parameter))for(const item of parameter.elements){
    if(item.initializer)defaults.set((item.propertyName??item.name).getText(source),item.initializer.getText(source))
   }
  }
  const fields=paramType?checker.getPropertiesOfType(paramType).filter(p=>
   p.declarations?.some(d=>d.getSourceFile().fileName.startsWith(pkg)&&!d.getSourceFile().fileName.includes("node_modules"))
  ).map(p=>({name:p.name,type:checker.typeToString(checker.getTypeOfSymbolAtLocation(p,declaration),declaration,ts.TypeFormatFlags.NoTruncation),
   required:!(p.flags&ts.SymbolFlags.Optional),default:defaults.get(p.name)??(p.flags&ts.SymbolFlags.Optional?"Optional":"Required")})):[]
  props.push({name,signature:name+checker.signatureToString(call,declaration,ts.TypeFormatFlags.NoTruncation),fields})
 }
 const file=path.join(pkg,"docs/entries",e.id+".json")
 const doc=JSON.parse(fs.readFileSync(file,"utf8"))
 if(process.argv.includes("--write")){doc.props=props;fs.writeFileSync(file,JSON.stringify(doc,null,2)+"\n")}
}
console.log("Checked public declaration documentation for",entries.length,"entries")
