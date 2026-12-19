"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(25);
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-sky-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Baggage Allowance</h2>
      <div className="rounded-xl bg-sky-50 p-5 dark:bg-sky-950"><div className="flex flex-wrap items-center justify-between gap-3 py-3"><strong className="text-3xl font-semibold tracking-tight">{n} kg</strong><span>23 kg included</span></div><input aria-label="Weight" type="range" className="w-full" max={32} value={n} onChange={e => set(+e.target.value)}/><div className="flex flex-wrap items-center justify-between gap-3 py-3"><span>Extra weight · $12/kg</span><b>${Math.max(0, n - 23) * 12}</b></div></div>
    </section>);
}
