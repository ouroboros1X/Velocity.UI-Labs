import { useState, useEffect } from "react"
import { CodePanel, CopyButton } from "./code-panel"
import { initialProps, type Entry } from "./catalog"
type Guide = {
  entry: string
  dependencies: string[]
  pages: { path: string; url: string; props: string[] }[]
}
function useFile<T>(url: string, json: boolean) {
  const [value, set] = useState<T>(),
    [failed, fail] = useState(false)
  useEffect(() => {
    if (!url) return
    const ctrl = new AbortController()
    fetch(url, { signal: ctrl.signal })
      .then((r) => {
        if (!r.ok) throw Error()
        return json ? r.json() : r.text()
      })
      .then(set)
      .catch(() => {
        if (!ctrl.signal.aborted) fail(true)
      })
    return () => ctrl.abort()
  }, [url, json])
  return { value, failed }
}
function Source({ url }: { url: string }) {
  const { value, failed } = useFile<string>(url, false)
  return <CodePanel code={value || ""} failed={failed} language={url.endsWith(".css.txt") ? "CSS" : "TSX"} />
}
export function Guide({
  item,
  tab,
  title,
  initial,
  choice,
}: {
  initial: string
  choice: number
  item: Entry
  tab: string
  title: string
}) {
  const { value: data, failed } = useFile<Guide>(
    item.thumbnail ? "" : "/examples/" + item.slug + ".json",
    true,
  )
  const [index, choose] = useState(0)
  if (item.thumbnail)
    return (
      <p className="instructions">
        View the <a href={"/docs/" + item.slug}>Velocity UI documentation</a> for API, usage, and integration details.
      </p>
    )
  if (!data) return <p className="instructions">{failed ? "Documentation unavailable" : "Loading…"}</p>
  const { pages, dependencies, entry } = data
  const page = pages[index]
  const command = dependencies.length
    ? "npm install " + dependencies.map((d) => (d.startsWith("@heroui/") ? d + "@3.2.9" : d)).join(" ")
    : ""
  const binding = entry === "default" ? "Demo" : "{ " + entry + " as Demo }"
  const props = item.extension
    ? { title: title || item.name, ...initialProps(item, initial) }
    : item.variants
      ? { variant: item.variants[choice] }
      : {}
  const attributes = Object.entries(props)
    .map(([name, value]) => " " + name + "={" + JSON.stringify(value) + "}")
    .join("")
  const usage =
    '"use client"\n\nimport ' +
    binding +
    ' from "@/' +
    pages[0].path.replace(/\.tsx$/, "") +
    '"\n\nexport default function Example() {\n  return <Demo' +
    attributes +
    " />\n}"
  if (tab === "Code")
    return (
      <>
        <div className="guide-pages">
          <label>
            Source file
            <select aria-label="Source file" value={index} onChange={(e) => choose(+e.target.value)}>
              {pages.map((f, i) => (
                <option key={f.path} value={i}>
                  {f.path}
                </option>
              ))}
            </select>
          </label>
          <a href={page.url} download={page.path.split("/").pop()}>
            Download
          </a>
        </div>
        <Source key={page.url} url={page.url} />
      </>
    )
  if (tab === "Install")
    return (
      <div className="guide-text">
        <h3>Project setup</h3>
        <p>Use React 19, TypeScript and Tailwind CSS 4. Configure @/ to resolve to your source root.</p>
        {command && (
          <>
            <p>Dependencies for the local example</p>
            <code>{command}</code>
            <CopyButton label="Copy dependencies" value={command} />
          </>
        )}
        {dependencies.includes("@heroui/react") && (
          <p>
            After Tailwind, add <code>@import "@heroui/styles";</code> to your stylesheet.{" "}
            <a href="/examples/heroui-license.txt">Apache 2.0 license</a>
          </p>
        )}
        <p>Save the files from Code at the listed paths. Keep imports and attribution intact.</p>
        {pages.map((f) => (
          <a key={f.path} href={f.url} download={f.path.split("/").pop()}>
            {f.path}
          </a>
        ))}
      </div>
    )
  return (
    <div className="guide-text">
      <h3>Usage</h3>
      <CodePanel code={usage} />
      <h3>API</h3>
      {item.extension && (
        <p>
          <code>title?: string</code> sets the accessible name of this example. Its default is “{item.name}”.
        </p>
      )}
      {item.control && (
        <p>
          <code>
            {typeof item.control.value === "string" ? "initialColor?: string" : "initialValue?: number"}
          </code>{" "}
          sets {item.control.label.toLowerCase()} when mounted. Default <code>{item.control.value}</code>.{" "}
          {typeof item.control.value === "string"
            ? "Use a six-digit hex color."
            : "Choose an integer from " + item.control.min + " to " + item.control.max + "."}
        </p>
      )}
      {pages.flatMap((f) => f.props).length > 0 ? (
        <details>
          <summary>TypeScript definitions</summary>
          <CodePanel code={pages.flatMap((f) => f.props).join("\n\n")} />
        </details>
      ) : (
        !item.extension && <p>See the function signature in {pages[0].path} for accepted props.</p>
      )}
      {item.variants && (
        <p>
          <code>variant?: string</code> defaults to {item.variants[0]}. Options include{" "}
          {item.variants.join(", ")}.
        </p>
      )}
      <h3>Accessibility</h3>
      <p>
        Keep visible focus indicators and descriptive labels.{" "}
        {item.category === "Forms & inputs"
          ? "Associate each field with a label and link validation errors to their fields."
          : item.category === "Overlays"
            ? "Check Escape dismissal and focus return to the trigger."
            : item.category === "Colors"
              ? "Pair color with text or a selected indicator. Test arrow keys and screen-reader announcements."
              : "Check Tab order at narrow widths and provide a reduced-motion alternative for animated content."}
      </p>
      {item.block && (
        <p>Preview data is illustrative. Connect persistence and server actions in your application.</p>
      )}
    </div>
  )
}
