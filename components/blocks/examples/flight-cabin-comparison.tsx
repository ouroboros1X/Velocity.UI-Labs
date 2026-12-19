"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(0);
    const options = ["Economy", "Premium", "Business"];
    const pick = (i: number) => <button key={i} type="button" aria-pressed={n === i} className={n === i ? "bg-zinc-950 text-white dark:bg-white dark:text-black" : "bg-zinc-100 dark:bg-zinc-800"} onClick={() => set(i)}>{options[i]}</button>;
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-sky-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Flight Cabin Comparison</h2>
      <div className="flex flex-wrap gap-2">{options.map((_, i) => pick(i))}</div><div className="mt-5 grid grid-cols-2 gap-4 rounded-xl border p-5"><span>Seat pitch</span><b>{[31, 38, 60][n]} inches</b><span>Checked bags</span><b>{n + 1}</b><span>Lounge</span><b>{n === 2 ? "Included" : "Paid"}</b><span>Upgrade cost</span><b>${[0, 125, 480][n]}</b></div>
    </section>);
}
