"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState([2, 5, 1, 12, 17]);
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-emerald-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Seed Germination Log</h2>
      <div className="grid gap-4 sm:grid-cols-2"><div className="grid grid-cols-5 gap-2">{Array.from({ length: 20 }, (_, i) => <button aria-label={"Seed " + (i + 1)} aria-pressed={n.includes(i)} key={i} className={n.includes(i) ? "bg-emerald-700 text-white" : "bg-stone-500/15"} onClick={() => set(n.includes(i) ? n.filter(j => j !== i) : [...n, i])}>{n.includes(i) ? "✓" : "·"}</button>)}</div><div className="rounded-xl bg-emerald-50 p-5 dark:bg-emerald-950">Tomato tray · {n.length} sprouts<p className="text-3xl font-semibold tracking-tight">{n.length * 5}%</p>Tap cells to record sprouts.</div></div>
    </section>);
}
