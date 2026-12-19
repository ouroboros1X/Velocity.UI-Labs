"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(7);
    const options = ["Glasshouse", "Observatory", "Riverboat", "Gallery"];
    const prices = [14, 22, 30, 18];
    const total = prices.reduce((a, x, i) => a + (n & 1 << i ? x : 0), 0);
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-sky-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">City Pass Planner</h2>
      {options.map((x, i) => <div className="flex flex-wrap items-center justify-between gap-3 py-3" key={x}><label><input type="checkbox" checked={!!(n & 1 << i)} onChange={() => set(n ^ 1 << i)}/> {x}</label>${prices[i]}</div>)}<div className="rounded-xl bg-sky-50 p-5 dark:bg-sky-950">Tickets ${total} · Pass $50<p>{total > 50 ? "Pass saves $" + (total - 50) : "Individual tickets cost no more than the pass"}</p></div>
    </section>);
}
