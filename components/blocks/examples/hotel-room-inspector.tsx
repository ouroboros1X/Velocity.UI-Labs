"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(0);
    const options = ["201", "202", "203"];
    const tasks = ["Fresh linen", "Minibar", "Bathroom"];
    const [rows, update] = useState<string[][]>([[], [], []]);
    const checked = rows[n];
    const pick = (i: number) => <button key={i} type="button" aria-pressed={n === i} className={n === i ? "bg-zinc-950 text-white dark:bg-white dark:text-black" : "bg-zinc-100 dark:bg-zinc-800"} onClick={() => set(i)}>{options[i]}</button>;
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-amber-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Hotel Room Inspector</h2>
      <div className="flex flex-wrap items-center justify-between gap-3 py-3"><div className="flex flex-wrap gap-2">{options.map((_, i) => pick(i))}</div><b>{tasks.length - checked.length} pending</b></div>{tasks.map(x => <label className="flex flex-wrap items-center justify-between gap-3 py-3" key={x}>{x}<input type="checkbox" checked={checked.includes(x)} onChange={() => update(rows.map((r, i) => i !== n ? r : r.includes(x) ? r.filter(y => y !== x) : [...r, x]))}/></label>)}
    </section>);
}
