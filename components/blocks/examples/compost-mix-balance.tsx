"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState([2, 3, 1, 2]);
    const options = ["Dry leaves", "Cardboard", "Peelings", "Grass"];
    const diff = n[0] + n[1] - 2 * (n[2] + n[3]);
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-emerald-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Compost Mix Balance</h2>
      {options.map((x, i) => <div className="flex flex-wrap items-center justify-between gap-3 py-3" key={x}><span>{x}</span><div><button aria-label={"Remove " + x} onClick={() => set(n.map((v, j) => i === j ? Math.max(0, v - 1) : v))}>−</button>{n[i]} scoops<button aria-label={"Add " + x} onClick={() => set(n.map((v, j) => i === j ? v + 1 : v))}>+</button></div></div>)}<div className="rounded-xl bg-emerald-50 p-5 dark:bg-emerald-950">Browns {n[0] + n[1]} · Greens {n[2] + n[3]}<p>Goal 2:1 · {diff > 0 ? "Add greens" : diff < 0 ? "Add browns" : n.some(Boolean) ? "Balanced" : "Empty"}</p></div>
    </section>);
}
