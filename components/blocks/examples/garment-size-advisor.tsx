"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(97);
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-violet-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Garment Size Advisor</h2>
      <label className="flex flex-wrap items-center justify-between gap-3 py-3">Chest · {n} cm<input type="range" min="82" max="121" value={n} onChange={e => set(+e.target.value)}/></label><div className="grid grid-cols-4 gap-2">{["S", "M", "L", "XL"].map((x, i) => <div key={x} className={"rounded-xl p-3 text-center " + (i === Math.floor((n - 82) / 10) ? "bg-violet-500 text-white" : "border")}><b className="text-3xl font-semibold tracking-tight">{x}</b><p>{82 + i * 10}–{91 + i * 10}</p></div>)}</div>
    </section>);
}
