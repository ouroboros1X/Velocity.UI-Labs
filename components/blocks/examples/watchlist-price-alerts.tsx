"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(160);
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-violet-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Watchlist Price Alerts</h2>
      <div className="flex flex-wrap items-center justify-between gap-3 py-3"><b>Noise cancelling headphones</b><span className="text-3xl font-semibold tracking-tight">$179</span></div><label className="flex flex-wrap items-center justify-between gap-3 py-3">Notify below ${n}<input type="range" min="100" max="240" value={n} onChange={e => set(+e.target.value)}/></label><div className="rounded-xl bg-violet-50 p-5 dark:bg-violet-950">{n > 179 ? "Target reached" : "Waiting for a price drop"}</div>
    </section>);
}
