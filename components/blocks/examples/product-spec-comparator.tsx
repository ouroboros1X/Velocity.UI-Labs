"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(false);
    const options = ["Resolution", "Weight", "Battery", "Mount"];
    const a = ["24 MP", "450 g", "520 shots", "E"];
    const b = ["42 MP", "512 g", "520 shots", "E"];
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-violet-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Product Spec Comparator</h2>
      <label className="flex flex-wrap items-center justify-between gap-3 py-3">Hide identical features<input type="checkbox" checked={n} onChange={() => set(!n)}/></label><table className="w-full text-left"><thead><tr><th>Feature</th><th>Arc</th><th>Arc Pro</th></tr></thead><tbody>{options.map((x, i) => (!n || a[i] !== b[i]) && <tr className="border-t" key={x}><td className="py-3">{x}</td><td>{a[i]}</td><td>{b[i]}</td></tr>)}</tbody></table>
    </section>);
}
