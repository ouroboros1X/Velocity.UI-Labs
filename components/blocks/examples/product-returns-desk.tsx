"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState([1]);
    const options = ["Pouch", "Case", "Strap"];
    const p = [18, 42, 12];
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-violet-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Product Returns Desk</h2>
      {options.map((x, i) => <div className="flex flex-wrap items-center justify-between gap-3 py-3" key={x}><label><input type="checkbox" checked={n.includes(i)} onChange={() => set(n.includes(i) ? n.filter(j => j !== i) : [...n, i])}/> {x}</label>${p[i]}</div>)}<div className="rounded-xl bg-violet-50 p-5 dark:bg-violet-950">Refund after $4 postage <b className="text-3xl font-semibold tracking-tight">${Math.max(0, n.reduce((a, i) => a + p[i], 0) - 4)}</b></div>
    </section>);
}
