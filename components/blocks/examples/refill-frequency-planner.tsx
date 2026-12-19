"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(1);
    const options = ["250 g", "500 g", "1 kg"];
    const [g, edit] = useState(20);
    const pick = (i: number) => <button key={i} type="button" aria-pressed={n === i} className={n === i ? "bg-zinc-950 text-white dark:bg-white dark:text-black" : "bg-zinc-100 dark:bg-zinc-800"} onClick={() => set(i)}>{options[i]}</button>;
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-violet-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Refill Frequency Planner</h2>
      <div className="flex flex-wrap gap-2">{options.map((_, i) => pick(i))}</div><label className="flex flex-wrap items-center justify-between gap-3 py-3">Daily use · {g} g<input type="range" min="10" max="60" value={g} onChange={e => edit(+e.target.value)}/></label><div className="rounded-xl bg-violet-50 p-5 dark:bg-violet-950">Refill every <b className="text-3xl font-semibold tracking-tight">{Math.floor([250, 500, 1000][n] / g)} days</b></div>
    </section>);
}
