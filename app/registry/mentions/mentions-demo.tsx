"use client"

import { useState } from "react"
import { Mentions, type MentionOption } from "@/components/spectrumui/mentions"

const OPTIONS: readonly MentionOption[] = [
  { value: "ada", label: "Ada Lovelace", subtitle: "Design systems", trigger: "@" },
  { value: "grace", label: "Grace Hopper", subtitle: "Compiler lead", trigger: "@" },
  { value: "linus", label: "Linus T.", subtitle: "Core infra", trigger: "@" },
  { value: "release", label: "release", subtitle: "Channel", trigger: "#" },
  { value: "accessibility", label: "accessibility", subtitle: "Topic", trigger: "#" },
]

export default function MentionsDemo() {
  const [value, setValue] = useState("Pair with @ada on #accessibility review")
  const [tokens, setTokens] = useState<string[]>(["@ada", "#accessibility"])

  return (
    <div className="mx-auto flex min-h-64 w-full max-w-md flex-col gap-2.5 p-4">
      <Mentions
        options={OPTIONS}
        value={value}
        onChange={(next, extracted) => {
          setValue(next)
          setTokens(extracted)
        }}
      />
      <p className="font-mono text-xs text-neutral-500">
        Detected tokens: {tokens.length ? tokens.join(", ") : "none"}
      </p>
    </div>
  )
}
