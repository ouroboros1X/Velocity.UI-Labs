"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(0);
    const options = ["EUR", "JPY", "GBP"];
    const [usd, amount] = useState(100);
    const pick = (i: number) => <button key={i} type="button" aria-pressed={n === i} className={n === i ? "bg-zinc-950 text-white dark:bg-white dark:text-black" : "bg-zinc-100 dark:bg-zinc-800"} onClick={() => set(i)}>{options[i]}</button>;
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-sky-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Travel Currency Desk</h2>
      <div className="grid gap-4 sm:grid-cols-2"><label>Budget in USD<input type="number" className="mt-2 block w-full rounded-lg border p-3" min="0" value={usd} onChange={e => amount(Math.max(0, +e.target.value))}/></label><div className="rounded-xl bg-sky-50 p-5 dark:bg-sky-950"><output className="text-3xl font-semibold tracking-tight">{(usd * [.91, 150, .78][n]).toFixed(2)} {options[n]}</output></div></div><div className="flex flex-wrap items-center justify-between gap-3 py-3"><div className="flex flex-wrap gap-2">{options.map((_, i) => pick(i))}</div> Sample rates</div>
    </section>);
}
