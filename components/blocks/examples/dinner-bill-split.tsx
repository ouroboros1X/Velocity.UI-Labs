"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(1);
    const options = ["10%", "15%", "20%"];
    const [v, edit] = useState(4);
    const pick = (i: number) => <button key={i} type="button" aria-pressed={n === i} className={n === i ? "bg-zinc-950 text-white dark:bg-white dark:text-black" : "bg-zinc-100 dark:bg-zinc-800"} onClick={() => set(i)}>{options[i]}</button>;
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-amber-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Dinner Bill Split</h2>
      <div className="flex flex-wrap items-center justify-between gap-3 py-3">Table 8 · $128.00<b>Tip {options[n]}</b></div><div className="flex flex-wrap gap-2">{options.map((_, i) => pick(i))}</div><label className="flex flex-wrap items-center justify-between gap-3 py-3">Guests<input className="w-20 border p-1" min="1" type="number" value={v} onChange={e => edit(Math.max(1, Math.floor(+e.target.value)))}/></label><div className="rounded-xl bg-amber-50 p-5 dark:bg-amber-950">Each guest pays <b className="text-3xl font-semibold tracking-tight">${(128 * (1.1 + n * .05) / v).toFixed(2)}</b></div>
    </section>);
}
