"use client"

import * as React from "react"
import { UserPlus } from "lucide-react"

export default function TeamInvitesRolesBlock({ variant = "Default" }: { variant?: string }) {
  const [email, setEmail] = React.useState("")
  const [role, setRole] = React.useState("Developer")
  const [members, setMembers] = React.useState([
    { email: "vinayak@velocityui.dev", role: "Owner" },
    { email: "design@velocityui.dev", role: "Maintainer" },
  ])

  const invite = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setMembers((m) => [...m, { email: email.trim(), role }])
    setEmail("")
  }

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-3xl rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6 text-zinc-950 dark:text-zinc-50 space-y-5"
    >
      <div>
        <h2 className="text-base font-semibold">Team Members & Roles</h2>
        <p className="text-xs text-zinc-500">Invite collaborators and assign role-based permissions.</p>
      </div>
      <form onSubmit={invite} className="flex flex-wrap gap-2 text-xs">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="colleague@velocityui.dev"
          aria-label="Invite email"
          className="flex-1 min-w-[180px] rounded-xl border border-zinc-200 dark:border-zinc-800 bg-transparent px-3 py-2 outline-none"
        />
        <select value={role} onChange={(e) => setRole(e.target.value)} aria-label="Role" className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2">
          <option>Developer</option>
          <option>Maintainer</option>
          <option>Viewer</option>
        </select>
        <button type="submit" className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 px-4 py-2 font-semibold text-white dark:text-zinc-900">
          <UserPlus className="h-3.5 w-3.5" />
          Invite
        </button>
      </form>
      <div className="divide-y divide-zinc-200 dark:divide-zinc-800 text-xs">
        {members.map((m) => (
          <div key={m.email} className="flex items-center justify-between py-2.5">
            <span className="font-medium">{m.email}</span>
            <span className="rounded-full border border-zinc-200 dark:border-zinc-800 px-2.5 py-0.5 text-[11px] text-zinc-500">
              {m.role}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
