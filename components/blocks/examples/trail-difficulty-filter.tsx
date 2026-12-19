"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(10);
    const options = ["Forest loop", "Granite falls", "Hillcrest ridge"];
    const km = [2, 8, 16];
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-sky-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Trail Difficulty Filter</h2>
      <label className="flex flex-wrap items-center justify-between gap-3 py-3">Up to {n} km<input type="range" min={2} max={18} value={n} onChange={e => set(+e.target.value)}/></label>{options.map((x, i) => km[i] <= n && <div key={x} className="mt-3"><div className="flex flex-wrap items-center justify-between gap-3 py-3"><b>{x}</b>{km[i]} km</div><div className="h-2 rounded-full bg-sky-500 transition-all" style={{ width: km[i] / 18 * 100 + "%" }}/></div>)}
    </section>);
}
