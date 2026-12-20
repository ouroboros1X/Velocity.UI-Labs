import {pageMetadata} from "@/lib/seo"
import {notFound} from "next/navigation"
import {guides} from "../../guides"
import {DocsShell,Heading} from "../../shell"
import {CodePanel} from "../../../code-panel"
const examples:Record<string,{code:string;language:string}>={
 installation:{language:"JSON",code:'{\n  "compilerOptions": {\n    "paths": { "@/*": ["./*"] }\n  }\n}'},
 styling:{language:"CSS",code:'@import "./typeset.css" layer(base);\n@import "tailwindcss";\n@import "tw-animate-css";'},
 "first-component":{language:"TSX",code:'"use client"\n\nimport { Button } from "@/components/shadcn/button"\n\nexport default function Example() {\n  return <Button onClick={() => alert("Saved")}>Save</Button>\n}'},
 blocks:{language:"TSX",code:'"use client"\n\nimport Demo from "@/components/blocks/examples/gradient-tiers"\n\nexport default function Pricing() {\n  return <Demo variant="Tinted" />\n}'}
}
export async function generateMetadata({params}:{params:Promise<{id:string}>}) {
 const {id}=await params
 const guide=guides.find(x=>x.id===id)
 return guide?pageMetadata(guide.title,guide.intro,"/docs/guide/"+id):{robots:{index:false,follow:false}}
}
export default async function Page({params}:{params:Promise<{id:string}>}) {
 const {id}=await params
 const g=guides.find(x=>x.id===id)
 if(!g)notFound()
 return <DocsShell active={"guide/"+id} title={g.title} sections={g.sections.map(s=>s[0])}>
  <h1>{g.title}</h1><p className="docs-intro">{g.intro}</p>
  {g.sections.map(([title,body])=><section key={title}><Heading>{title}</Heading><p>{body}</p></section>)}
  {examples[id]&&<CodePanel code={examples[id].code} language={examples[id].language}/>}
  {id==="first-component"&&<p><a href="/docs/shadcn-button">Button setup and source files →</a></p>}
  {id==="blocks"&&<p><a href="/docs/gradient-tiers">Gradient Tiers setup and source files →</a></p>}
  {(id==="installation"||id==="styling")&&<section><Heading>Shared stylesheet files</Heading>
   <p>These are the project’s global stylesheets. Save them together under <code>app/</code> if using the same setup.</p>
   <p><a href="/examples/setup/globals.css.txt" download="globals.css">globals.css ↓</a></p>
   <p><a href="/examples/setup/typeset.css.txt" download="typeset.css">typeset.css ↓</a></p>
   <p>The global stylesheet imports Tailwind CSS 4 and tw-animate-css. The project layout supplies Geist font variables through the <code>geist</code> package. Install these dependencies and include the stylesheet in your root layout.</p>
   <CodePanel code="npm install tailwindcss@^4 tw-animate-css@^1 geist" language="Shell"/>
  </section>}
  <div className="docs-next">{guides.filter(x=>x.id!==id).map(x=><a key={x.id} href={"/docs/guide/"+x.id}>{x.title} →</a>)}</div>
 </DocsShell>
}
