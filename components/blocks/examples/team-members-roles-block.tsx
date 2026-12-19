"use client";

import React, { useState } from "react";

interface Member {
  id: string;
  name: string;
  email: string;
  role: "Owner" | "Admin" | "Editor";
}

export function TeamMembersRolesBlock({ variant = "Directory" }: { variant?: string }) {
  const [members, setMembers] = useState<Member[]>([
    { id: "1", name: "Aiden Kim", email: "aiden@velocity.ui", role: "Owner" },
    { id: "2", name: "Maya Rao", email: "maya@velocity.ui", role: "Admin" },
    { id: "3", name: "Liam Ng", email: "liam@velocity.ui", role: "Editor" },
  ]);
  const [inviteEmail, setInviteEmail] = useState("");

  const updateRole = (id: string, role: Member["role"]) =>
    setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, role } : m)));

  const invite = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = inviteEmail.trim();
    if (!clean) return;
    setMembers((prev) => [...prev, { id: String(Date.now()), name: clean.split("@")[0], email: clean, role: "Editor" }]);
    setInviteEmail("");
  };

  return (
    <div className="w-full max-w-lg rounded-2xl border border-zinc-200 bg-white p-5 text-xs shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-center justify-between pb-3">
        <div>
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Team Members ({variant})</h3>
          <p className="text-zinc-500">Manage workspace roles and invitations</p>
        </div>
        <span className="font-mono text-[11px] text-zinc-500">{members.length} seats</span>
      </div>

      <form onSubmit={invite} className="mb-3 flex gap-2">
        <input
          type="email"
          value={inviteEmail}
          onChange={(e) => setInviteEmail(e.target.value)}
          placeholder="colleague@company.com"
          className="flex-1 rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-1.5 outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900"
        />
        <button type="submit" className="rounded-xl bg-indigo-600 px-3.5 py-1.5 font-semibold text-white hover:bg-indigo-500">
          Invite
        </button>
      </form>

      <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
        {members.map((m) => (
          <div key={m.id} className="flex items-center justify-between py-2.5">
            <div>
              <div className="font-medium text-zinc-900 dark:text-zinc-100">{m.name}</div>
              <div className="text-[11px] text-zinc-500">{m.email}</div>
            </div>
            <select
              aria-label={`Role for ${m.name}`}
              value={m.role}
              onChange={(e) => updateRole(m.id, e.target.value as Member["role"])}
              className="rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-1 text-[11px] dark:border-zinc-800 dark:bg-zinc-900"
            >
              <option value="Owner">Owner</option>
              <option value="Admin">Admin</option>
              <option value="Editor">Editor</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Demo({ variant = "Directory" }: { variant?: string }) {
  return <TeamMembersRolesBlock variant={variant} />;
}

export default Demo;
