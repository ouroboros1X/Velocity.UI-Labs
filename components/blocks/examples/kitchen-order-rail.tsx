"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState([0, 1, 2]);
    const options = ["Toast", "Eggs", "Fruit bowl"];
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-amber-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Kitchen Order Rail</h2>
      <div className="grid gap-3 sm:grid-cols-3">{["Queued", "Cooking", "Ready"].map((stage, i) => <div key={stage} className="rounded-xl bg-amber-50 p-5 dark:bg-amber-950"><b>{stage}</b>{options.map((x, j) => n[j] === i && <button className="mt-4 block border" key={x} onClick={() => set(n.map((y, k) => k === j ? (i + 1) % 3 : y))}>{x} · {i === 2 ? "Requeue" : "Advance"}</button>)}</div>)}</div>
    </section>);
}
