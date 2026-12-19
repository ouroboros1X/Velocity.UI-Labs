"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState("FOR ARI");
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-violet-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Engraved Gift Preview</h2>
      <div className="grid h-44 place-items-center rounded-xl bg-stone-900"><span className="rounded-lg bg-amber-200 px-6 py-4 font-serif tracking-widest text-amber-950">{n || "Your text"}</span></div><label className="flex flex-wrap items-center justify-between gap-3 py-3">Engraving<input className="rounded border p-2" maxLength={16} value={n} onChange={e => set(e.target.value)}/>{n.length}/16</label>
    </section>);
}
