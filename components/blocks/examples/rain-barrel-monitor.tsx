"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(7);
    const liters = n * 20;
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-emerald-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Rain Barrel Monitor</h2>
      <div className="grid gap-4 sm:grid-cols-2"><div className="relative mx-auto flex h-44 w-32 items-end overflow-hidden rounded-xl border"><div className="w-full bg-sky-500/60 transition-all" style={{ height: Math.min(100, liters / 2) + "%" }}/><b className="absolute inset-x-0 top-1/2 text-center">{Math.min(200, liters)} / 200 L</b></div><div><label>Rainfall {n} mm<input aria-label="Rain" type="range" className="my-4 w-full" max="20" value={n} onChange={e => set(+e.target.value)}/></label>25 m² roof · 80% collection<p className="mt-3">Overflow {Math.max(0, liters - 200)} L</p></div></div>
    </section>);
}
