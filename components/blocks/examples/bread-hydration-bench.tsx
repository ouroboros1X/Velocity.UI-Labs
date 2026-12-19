"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(72);
    const [flour, edit] = useState(500);
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-orange-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Bread Hydration Bench</h2>
      <div className="grid gap-4 sm:grid-cols-2"><div><label className="flex flex-wrap items-center justify-between gap-3 py-3">Flour (g)<input type="number" min="50" className="w-24 border p-2" value={flour} onChange={e => edit(Math.max(50, +e.target.value))}/></label><label className="flex flex-wrap items-center justify-between gap-3 py-3">Hydration {n}%<input type="range" min="55" max="90" value={n} onChange={e => set(+e.target.value)}/></label></div><div className="rounded-xl bg-orange-50 p-5 dark:bg-orange-950">Mixing water<p className="text-3xl font-semibold tracking-tight">{Math.round(flour * n / 100)} g</p>Salt · {Math.round(flour * .02)} g</div></div>
    </section>);
}
