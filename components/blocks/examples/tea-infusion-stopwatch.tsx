"use client";
import { useEffect, useState } from "react";
export default function Demo() {
    const [n, set] = useState(0);
    const options = ["Green", "Black", "Herbal"];
    const times = [120, 180, 300];
    const [t, tick] = useState(120);
    const [running, run] = useState(false);
    useEffect(() => { run(false); tick([120, 180, 300][n]); }, [n]);
    useEffect(() => { if (!running || !t)
        return; const id = setTimeout(() => tick(t - 1), 1000); return () => clearTimeout(id); }, [running, t]);
    const pick = (i: number) => <button key={i} type="button" aria-pressed={n === i} className={n === i ? "bg-zinc-950 text-white dark:bg-white dark:text-black" : "bg-zinc-100 dark:bg-zinc-800"} onClick={() => set(i)}>{options[i]}</button>;
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-orange-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Tea Infusion Stopwatch</h2>
      <div className="flex flex-wrap gap-2">{options.map((_, i) => pick(i))}</div><div className="flex flex-wrap items-center justify-between gap-3 py-3"><output className="text-3xl font-semibold tracking-tight">{Math.floor(t / 60)}:{String(t % 60).padStart(2, "0")}</output><button className="bg-zinc-900 text-white dark:bg-white dark:text-black" onClick={() => run(!running)} disabled={!t}>{!t ? "Ready" : running ? "Pause" : "Start"}</button><button onClick={() => { run(false); tick(times[n]); }}>Reset</button></div><progress className="w-full" max={times[n]} value={times[n] - t}/>
    </section>);
}
