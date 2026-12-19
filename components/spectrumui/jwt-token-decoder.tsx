"use client"

import * as React from "react"

export interface JwtTokenDecoderProps extends React.HTMLAttributes<HTMLDivElement> {}

const DEFAULT_JWT =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ2eF8xMDQiLCJyb2xlIjoiYWRtaW4iLCJpc3MiOiJ2ZWxvY2l0eS51aSJ9.sig_demo"

function decodePart(seg: string): string {
  try {
    const b64 = seg.replace(/-/g, "+").replace(/_/g, "/")
    const json = atob(b64)
    return JSON.stringify(JSON.parse(json), null, 2)
  } catch {
    return '{"error": "Invalid Base64URL segment"}'
  }
}

/** Interactive JWT token inspector splitting and decoding Base64URL header and payload JSON blocks. */
export function JwtTokenDecoder({ className, ...props }: JwtTokenDecoderProps) {
  const [jwt, setJwt] = React.useState(DEFAULT_JWT)
  const parts = jwt.split(".")

  return (
    <div
      className={[
        "mx-auto w-full max-w-lg space-y-3 rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <div className="flex items-center justify-between text-xs font-semibold">
        <span>JWT Token Decoder</span>
        <span className="rounded-full bg-sky-500/10 px-2 py-0.5 font-mono text-[10px] text-sky-600 dark:text-sky-300">
          {parts.length === 3 ? "3 segments" : "Malformed"}
        </span>
      </div>

      <textarea
        value={jwt}
        onChange={(e) => setJwt(e.target.value)}
        rows={2}
        className="w-full rounded-xl border border-neutral-200 bg-neutral-50 p-2.5 font-mono text-[11px] outline-none dark:border-neutral-800 dark:bg-neutral-900"
      />

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <pre className="overflow-x-auto rounded-xl bg-neutral-950 p-3 font-mono text-[11px] text-rose-300">
          {decodePart(parts[0] ?? "")}
        </pre>
        <pre className="overflow-x-auto rounded-xl bg-neutral-950 p-3 font-mono text-[11px] text-emerald-300">
          {decodePart(parts[1] ?? "")}
        </pre>
      </div>
    </div>
  )
}
