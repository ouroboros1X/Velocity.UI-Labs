"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(36);
    const tier = n >= 100 ? 2 : n >= 25 ? 1 : 0;
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-violet-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Wholesale Breakpoints</h2>
      <label className="flex flex-wrap items-center justify-between gap-3 py-3">Units<input className="w-24 border p-2" type="number" min={1} value={n} onChange={e => set(Math.max(1, Math.floor(+e.target.value)))}/></label>{["1–24", "25–99", "100+"].map((x, i) => <div className={"flex justify-between p-3 " + (i === tier ? "bg-violet-400/20" : "")} key={x}>{x}<b>${10 - i * 2} each</b></div>)}<div className="flex flex-wrap items-center justify-between gap-3 py-3">Order total<b className="text-3xl font-semibold tracking-tight">${n * (10 - tier * 2)}</b></div>
    </section>);
}
