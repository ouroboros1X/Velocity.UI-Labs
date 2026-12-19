"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(180);
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-orange-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Oven Temperature Dial</h2>
      <label className="flex flex-wrap items-center justify-between gap-3 py-3">Conventional {n}°C<input type="range" min="100" max="250" step="5" value={n} onChange={e => set(+e.target.value)}/></label><div className="grid gap-4 sm:grid-cols-2"><div className="rounded-xl bg-orange-50 p-5 dark:bg-orange-950">Fahrenheit<p className="text-3xl font-semibold tracking-tight">{n * 1.8 + 32}°F</p></div><div className="rounded-xl bg-orange-50 p-5 dark:bg-orange-950">Fan estimate<p className="text-3xl font-semibold tracking-tight">{n - 20}°C</p></div></div>
    </section>);
}
