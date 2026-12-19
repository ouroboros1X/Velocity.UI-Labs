"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(0);
    const options = ["Kale", "Peas", "Mint", "Erase"];
    const [bed, plant] = useState<number[]>(Array(16).fill(3));
    const pick = (i: number) => <button key={i} type="button" aria-pressed={n === i} className={n === i ? "bg-zinc-950 text-white dark:bg-white dark:text-black" : "bg-zinc-100 dark:bg-zinc-800"} onClick={() => set(i)}>{options[i]}</button>;
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-emerald-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Raised Bed Designer</h2>
      <div className="grid gap-4 sm:grid-cols-2"><div><div className="flex flex-wrap gap-2">{options.map((_, i) => pick(i))}</div><p className="my-4">Select a crop, then choose a square.</p>{bed.filter(x => x !== 3).length}/16 planted</div><div className="grid grid-cols-4 gap-1">{bed.map((x, i) => <button key={i} aria-label={"Square " + (i + 1) + " " + options[x]} className={["bg-emerald-600 text-white", "bg-lime-300 text-black", "bg-teal-800 text-white", "border border-dashed"][x]} onClick={() => plant(bed.map((v, j) => i === j ? n : v))}>{x === 3 ? "+" : options[x][0]}</button>)}</div></div>
    </section>);
}
