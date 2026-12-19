"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(0);
    const options = ["All", "Open", "Occupied"];
    const pick = (i: number) => <button key={i} type="button" aria-pressed={n === i} className={n === i ? "bg-zinc-950 text-white dark:bg-white dark:text-black" : "bg-zinc-100 dark:bg-zinc-800"} onClick={() => set(i)}>{options[i]}</button>;
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-amber-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Room Occupancy Board</h2>
      <div className="flex flex-wrap gap-2">{options.map((_, i) => pick(i))}</div><div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">{[1, 2, 2, 1, 2, 1, 1, 2, 1, 1, 2, 2].map((j, i) => (!n || n === j) && <div key={i} className={"rounded-lg p-3 " + (j === 1 ? "bg-emerald-500/20" : "bg-zinc-500/15")}><b>{301 + i}</b><small className="block">{options[j]}</small></div>)}</div>
    </section>);
}
