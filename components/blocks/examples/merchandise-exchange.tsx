"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(-1);
    const options = ["XS", "S", "M", "L", "XL"];
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-violet-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Merchandise Exchange</h2>
      <div className="flex flex-wrap items-center justify-between gap-3 py-3">Original · Classic tee <b>Size M</b></div><div className="flex flex-wrap gap-2">{options.map((x, i) => <button key={x} disabled={i === 2 || i === 4} className={"disabled:line-through " + (n === i ? "bg-violet-600 text-white" : "border")} onClick={() => set(i)}>{x}</button>)}</div><p className="mt-4 rounded-xl border p-4">{n < 0 ? "Select replacement · XL unavailable" : "M → " + options[n] + " · No price difference"}</p>
    </section>);
}
