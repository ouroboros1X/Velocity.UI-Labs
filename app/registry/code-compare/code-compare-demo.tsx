"use client"

import { CodeCompare } from "@/components/spectrumui/code-compare"

const BEFORE = `export function greet(name: string) {
  return "Hello " + name
}`

const AFTER = `export function greet(name: string, polite = true) {
  const prefix = polite ? "Welcome" : "Hello"
  return \`\${prefix}, \${name}!\`
}`

export default function CodeCompareDemo() {
  return (
    <div className="mx-auto w-full max-w-2xl p-3">
      <CodeCompare beforeCode={BEFORE} afterCode={AFTER} beforeLabel="v1/greet.ts" afterLabel="v2/greet.ts" />
    </div>
  )
}
