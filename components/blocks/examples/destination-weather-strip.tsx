"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(0);
    const options = ["Mon", "Tue", "Wed", "Thu", "Fri"];
    const temps = [23, 26, 28, 17, 21];
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-sky-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Destination Weather Strip</h2>
      <div className="flex flex-wrap items-center justify-between gap-3 py-3"><span className="text-3xl font-semibold tracking-tight">Lisbon · {temps[n]}°C</span>{n === 3 ? "Bring a raincoat" : "Clear skies"}</div><div className="flex items-end gap-1">{temps.map((t, i) => <button key={i} className={"flex-1 " + (i === n ? "bg-sky-600 text-white" : "bg-zinc-400/20")} style={{ height: t * 5 }} onClick={() => set(i)}>{options[i]}<br />{t}°</button>)}</div>
    </section>);
}
