"use client";

import React, { useState } from "react";
import { MailPlus, Trash2, UserCheck, Users } from "lucide-react";

export type TeamDirectoryInviteBlockVariant = "Directory" | "Compact";

export interface TeamDirectoryInviteBlockProps {
  variant?: TeamDirectoryInviteBlockVariant;
  className?: string;
}

interface Member {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Editor" | "Viewer";
  status: "Active" | "Pending";
}

const INITIAL_MEMBERS: Member[] = [
  { id: "m1", name: "Aarav Mehta", email: "aarav@velocityui.dev", role: "Admin", status: "Active" },
  { id: "m2", name: "Sofia Lindqvist", email: "sofia@velocityui.dev", role: "Editor", status: "Active" },
  { id: "m3", name: "Devon Brooks", email: "devon@velocityui.dev", role: "Viewer", status: "Pending" },
];

export function TeamDirectoryInviteBlock({
  variant = "Directory",
  className = "",
}: TeamDirectoryInviteBlockProps) {
  const [members, setMembers] = useState<Member[]>(INITIAL_MEMBERS);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Member["role"]>("Editor");

  const inviteMember = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = email.trim();
    if (!clean || !clean.includes("@")) return;
    const handle = clean.split("@")[0];
    setMembers((prev) => [
      {
        id: `m-${Date.now()}`,
        name: handle.charAt(0).toUpperCase() + handle.slice(1),
        email: clean,
        role,
        status: "Pending",
      },
      ...prev,
    ]);
    setEmail("");
  };

  const updateRole = (id: string, nextRole: Member["role"]) => {
    setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, role: nextRole } : m)));
  };

  const removeMember = (id: string) => {
    setMembers((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <div
      className={`w-full rounded-2xl border border-zinc-200 bg-white text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="border-b border-zinc-200 p-4 dark:border-zinc-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
              <Users className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold">Team Directory & Invites</h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {members.length} seats allocated · {variant} view
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
            <UserCheck className="h-3 w-3" />
            {members.filter((m) => m.status === "Active").length} Active
          </span>
        </div>

        <form onSubmit={inviteMember} className="mt-4 flex flex-col gap-2 sm:flex-row">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="teammate@company.com"
            className="h-9 flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs outline-none focus:border-blue-500 dark:border-zinc-800 dark:bg-zinc-900"
          />
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as Member["role"])}
            className="h-9 rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs outline-none dark:border-zinc-800 dark:bg-zinc-900"
          >
            <option value="Admin">Admin</option>
            <option value="Editor">Editor</option>
            <option value="Viewer">Viewer</option>
          </select>
          <button
            type="submit"
            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 text-xs font-medium text-white transition hover:bg-zinc-800 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            <MailPlus className="h-3.5 w-3.5" />
            Send Invite
          </button>
        </form>
      </div>

      <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
        {members.map((member) => (
          <div
            key={member.id}
            className={`flex flex-wrap items-center justify-between gap-3 px-4 ${
              variant === "Compact" ? "py-2.5" : "py-3"
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-200 text-xs font-semibold text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
                {member.name.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <span>{member.name}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-medium ${
                      member.status === "Active"
                        ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                        : "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                    }`}
                  >
                    {member.status}
                  </span>
                </div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">{member.email}</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <select
                value={member.role}
                onChange={(e) => updateRole(member.id, e.target.value as Member["role"])}
                className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 text-xs dark:border-zinc-800 dark:bg-zinc-900"
              >
                <option value="Admin">Admin</option>
                <option value="Editor">Editor</option>
                <option value="Viewer">Viewer</option>
              </select>
              <button
                type="button"
                aria-label={`Remove ${member.name}`}
                onClick={() => removeMember(member.id)}
                className="flex h-7 w-7 items-center justify-center rounded-md text-zinc-400 transition hover:bg-rose-500/10 hover:text-rose-500"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
