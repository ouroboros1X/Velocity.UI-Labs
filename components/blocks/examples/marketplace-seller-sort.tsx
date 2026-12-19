"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(0);
    const options = ["Price", "Delivery"];
    const pick = (i: number) => <button key={i} type="button" aria-pressed={n === i} className={n === i ? "bg-zinc-950 text-white dark:bg-white dark:text-black" : "bg-zinc-100 dark:bg-zinc-800"} onClick={() => set(i)}>{options[i]}</button>;
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-violet-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Marketplace Seller Sort</h2>
      <div className="flex flex-wrap items-center justify-between gap-3 py-3">Sort offers <div className="flex flex-wrap gap-2">{options.map((_, i) => pick(i))}</div></div>{[["Oak", 43, 4], ["Ray", 51, 1], ["Kai", 45, 2]].sort((a, b) => Number(a[n + 1]) - Number(b[n + 1])).map(([x, p, d]) => <div className="flex flex-wrap items-center justify-between gap-3 py-3" key={x}><b>{x}</b><span>{d} day delivery</span>${p}</div>)}
    </section>);
}
