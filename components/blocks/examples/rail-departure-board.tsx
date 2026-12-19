"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState("");
    const options = ["Bath", "Oxford", "Bath", "York"];
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-sky-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Rail Departure Board</h2>
      <input className="mb-3 w-full rounded-lg border p-3" placeholder="Destination" aria-label="Destination" value={n} onChange={e => set(e.target.value)}/>{options.map((x, i) => x.toLowerCase().includes(n.toLowerCase()) && <div className="flex flex-wrap items-center justify-between gap-3 py-3" key={i}><code>1{i}:20</code><b>{x}</b><span>Platform {i + 3}</span>{i === 1 ? "Delayed" : "On time"}</div>)}{!options.some(x => x.toLowerCase().includes(n.toLowerCase())) && "No trains found"}
    </section>);
}
