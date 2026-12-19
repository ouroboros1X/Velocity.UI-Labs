"use client"

import * as React from "react"
import { Search, UserPlus } from "lucide-react"

const INITIAL_MEMBERS = [
  { id: "1", name: "Aria Chen", email: "aria@velocityui.dev", role: "Owner" },
  { id: "2", name: "Liam Patel", email: "liam@velocityui.dev", role: "Maintainer" },
  { id: "3", name: "Nora Silva", email: "nora@velocityui.dev", role: "Viewer" },
]

export default function TeamMembersPermissionsBlock({ variant = "Default" }: { variant?: string }) {
  const [members, setMembers] = React.useState(INITIAL_MEMBERS)
  const [query, setQuery] = React.useState("")

  const filtered = members.filter(
    (m) => m.name.toLowerCase().includes(query.toLowerCase()) || m.email.toLowerCase().includes(query.toLowerCase()),
  )

  const updateRole = (id: string, role: string) => {
    setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, role } : m)))
  }

  return (
    <section
      data-variant={variant}
      className="mx-auto w-full max-w-4xl rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 text-zinc-950 dark:text-zinc-50"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter team members..."
            className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-8 pr-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
        <button
          type="button"
          onClick={() =>
            setMembers((prev) => [
              ...prev,
              { id: String(Date.now()), name: `Member ${prev.length + 1}`, email: `user${prev.length + 1}@velocityui.dev`, role: "Viewer" },
            ])
          }
          className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 px-3.5 py-2 text-xs font-semibold text-white dark:text-zinc-900"
        >
          <UserPlus className="w-3.5 h-3.5" /> Invite
        </button>
      </div>
      <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
        <table className="w-full text-left text-xs">
          <thead className="bg-zinc-50 dark:bg-zinc-900/60 text-zinc-500 border-b border-zinc-200 dark:border-zinc-800">
            <tr>
              <th className="px-4 py-2.5 font-medium">Member</th>
              <th className="px-4 py-2.5 font-medium">Email</th>
              <th className="px-4 py-2.5 font-medium text-right">Role</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {filtered.map((m) => (
              <tr key={m.id}>
                <td className="px-4 py-3 font-medium">{m.name}</td>
                <td className="px-4 py-3 text-zinc-500">{m.email}</td>
                <td className="px-4 py-3 text-right">
                  <select
                    aria-label={`Role for ${m.name}`}
                    value={m.role}
                    onChange={(e) => updateRole(m.id, e.target.value)}
                    className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2.5 py-1 text-xs"
                  >
                    <option value="Owner">Owner</option>
                    <option value="Maintainer">Maintainer</option>
                    <option value="Viewer">Viewer</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
