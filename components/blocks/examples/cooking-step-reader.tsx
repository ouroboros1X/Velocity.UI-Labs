"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState(0);
    const options = ["Boil water", "Cook pasta", "Finish sauce", "Serve"];
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-orange-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Cooking Step Reader</h2>
      <div className="flex flex-wrap items-center justify-between gap-3 py-3"><progress value={n + 1} max={4}/> Step {n + 1}/4</div><div className="rounded-xl bg-orange-50 p-5 dark:bg-orange-950"><b className="text-3xl font-semibold tracking-tight">{options[n]}</b><p className="mt-4">{["Season a large pot with salt.", "Cook spaghetti until al dente. Reserve a cup of cooking water.", "Toss pasta with pesto, adding water a spoon at a time.", "Top with basil and toasted pine nuts."][n]}</p></div><div className="flex flex-wrap items-center justify-between gap-3 py-3"><button disabled={!n} onClick={() => set(n - 1)}>Back</button><button className="bg-zinc-900 text-white dark:bg-white dark:text-black" onClick={() => set((n + 1) % 4)}>{n === 3 ? "Start again" : "Next step"}</button></div>
    </section>);
}
