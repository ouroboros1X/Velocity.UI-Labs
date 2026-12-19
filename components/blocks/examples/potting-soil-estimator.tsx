"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState([35, 30, 4]);
    const options = ["Diameter (cm)", "Depth (cm)", "Pots"];
    const volume = Math.PI * n[0] ** 2 * n[1] * n[2] / 4000;
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-emerald-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Potting Soil Estimator</h2>
      <div className="grid grid-cols-3 gap-3">{options.map((x, i) => <label key={x}>{x}<input className="my-3 block w-full border p-2" type="number" min="1" value={n[i]} onChange={e => set(n.map((v, j) => i === j ? Math.max(1, Math.round(+e.target.value)) : v))}/></label>)}</div><div className="flex flex-wrap items-center justify-between gap-3 py-3"><strong className="text-3xl font-semibold tracking-tight">{volume.toFixed(1)} L</strong>{Math.ceil(volume / 20)} bags of 20 L</div>
    </section>);
}
