"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(1);
    const options = ["Small", "Medium", "Large"];
    const [oat, milk] = useState(false);
    const pick = (i: number) => <button key={i} type="button" aria-pressed={n === i} className={n === i ? "bg-zinc-950 text-white dark:bg-white dark:text-black" : "bg-zinc-100 dark:bg-zinc-800"} onClick={() => set(i)}>{options[i]}</button>;
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-amber-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Cafe Drink Builder</h2>
      <div className="grid gap-4 sm:grid-cols-2"><div className="rounded-xl bg-amber-50 p-5 dark:bg-amber-950"><div className="mx-auto flex items-end rounded-b-3xl border-4 border-amber-800 bg-amber-100" style={{ height: 100 + n * 20, width: 95 + n * 15 }}><div className="w-full rounded-b-xl bg-amber-900" style={{ height: oat ? "50%" : "85%" }}/></div></div><div><div className="flex flex-wrap gap-2">{options.map((_, i) => pick(i))}</div><label className="flex flex-wrap items-center justify-between gap-3 py-3"><input type="checkbox" checked={oat} onChange={() => milk(!oat)}/> Oat milk + $1</label><div className="text-3xl font-semibold tracking-tight">${3 + n + Number(oat)}</div></div></div>
    </section>);
}
