"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(45);
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-violet-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Stock Replenishment</h2>
      <div className="grid gap-4 sm:grid-cols-2">{["East", "West"].map((x, i) => <div key={x} className="rounded-xl bg-violet-50 p-5 dark:bg-violet-950">{x}<p className="text-3xl font-semibold tracking-tight">{i ? 60 - n : n}</p><button disabled={(i ? 60 - n : n) === 0} className="bg-zinc-900 text-white dark:bg-white dark:text-black" onClick={() => set(n + (i ? 1 : -1))}>Move one {i ? "east" : "west"}</button></div>)}</div><div className="flex flex-wrap items-center justify-between gap-3 py-3">Total stock · 60<button onClick={() => set(30)}>Balance</button></div>
    </section>);
}
