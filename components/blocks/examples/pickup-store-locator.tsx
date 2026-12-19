"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(false);
    const options = ["Soho", "Camden", "Shoreditch"];
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-violet-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Pickup Store Locator</h2>
      <label className="flex flex-wrap items-center justify-between gap-3 py-3">In stock only<input type="checkbox" checked={n} onChange={() => set(!n)}/></label>{options.map((x, i) => (!n || i !== 1) && <div key={x} className="flex justify-between border-t py-4"><div><b>{x}</b><p>{i + 1}.2 miles</p></div><span>{i === 1 ? "Sold out" : "Pickup today"}</span></div>)}
    </section>);
}
