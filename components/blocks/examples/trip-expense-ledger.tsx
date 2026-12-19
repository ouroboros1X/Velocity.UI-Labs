"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState([35, 28]);
    const [v, edit] = useState("");
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-sky-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Trip Expense Ledger</h2>
      <div className="flex flex-wrap items-center justify-between gap-3 py-3"><b className="text-3xl font-semibold tracking-tight">${350 - n.reduce((a, b) => a + b, 0)}</b> of $350 left</div><form className="flex flex-wrap items-center justify-between gap-3 py-3" onSubmit={e => { e.preventDefault(); if (+v > 0) {
        set([...n, +v]);
        edit("");
    } }}><input className="border p-2" type="number" min="1" placeholder="Expense in USD" aria-label="Expense" value={v} onChange={e => edit(e.target.value)}/><button className="bg-zinc-900 text-white dark:bg-white dark:text-black">Log expense</button></form>{n.map((x, i) => <div key={i} className="flex flex-wrap items-center justify-between gap-3 py-3">Expense {i + 1} · ${x}<button onClick={() => set(n.filter((_, j) => j !== i))}>Delete</button></div>)}
    </section>);
}
