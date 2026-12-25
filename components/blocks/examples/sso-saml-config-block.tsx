"use client"

import * as React from "react"

export default function SsoSamlConfigBlock({ variant = "Default" }: { variant?: string }) {
  const [enforced, setEnforced] = React.useState(true)

  return (
    <section data-variant={variant} className="mx-auto w-full max-w-2xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold">SAML 2.0 Single Sign-On</h2>
          <p className="text-xs text-zinc-500">Require identity provider authentication for all members.</p>
        </div>
        <button type="button" onClick={() => setEnforced((e) => !e)} className={`rounded-full px-3 py-1 text-xs font-semibold ${enforced ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" : "bg-zinc-200 dark:bg-zinc-800 text-zinc-500"}`}>
          {enforced ? "Enforced" : "Optional"}
        </button>
      </div>
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-3 font-mono text-[11px] text-zinc-500">
        ACS URL: https://velocity-ui-labs.vercel.app/api/auth/saml/callback
      </div>
    </section>
  )
}
