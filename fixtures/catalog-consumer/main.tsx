import * as React from "react"
import {createRoot} from "react-dom/client"
import "./style.css"

const examples = import.meta.glob<{default: React.ComponentType}>("./examples/*.tsx", { eager: true })
const root = createRoot(document.getElementById("root")!)
function show() {
  const id = location.hash.slice(1)
  const Example = examples["./examples/" + id + ".tsx"]?.default
  if (!Example) throw new Error("Missing example " + id)
  root.render(<main key={id} data-example={id} className="mx-auto max-w-5xl bg-background p-6 text-foreground"><Example /></main>)
}
window.addEventListener("hashchange", show)
show()
