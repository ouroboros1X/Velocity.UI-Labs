"use client";
import { useState } from "react";
export default function Demo() {
    const [n, set] = useState("");
    const [done, save] = useState(false);
    return (<section className="mx-auto w-full max-w-3xl rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 sm:p-8 [&_button]:cursor-pointer [&_button]:rounded-lg [&_button]:px-3 [&_button]:py-2 [&_button]:transition-opacity [&_button:hover]:opacity-80 [&_input]:max-w-full [&_input]:accent-violet-500">
      <h2 className="mb-5 text-xl font-semibold tracking-tight">Warranty Registration</h2>
      {done ? <div className="rounded-xl bg-violet-50 p-5 dark:bg-violet-950">Registered locally · {n}<button onClick={() => save(false)}>Edit</button></div> : <form onSubmit={e => { e.preventDefault(); save(true); }}><label>Serial number<input className="my-3 block w-full border p-3 font-mono" placeholder="VX-0000" value={n} required pattern="VX-[0-9]{4}" onChange={e => set(e.target.value.toUpperCase())}/></label><div className="flex flex-wrap items-center justify-between gap-3 py-3">VX followed by a dash and four digits<button className="bg-zinc-900 text-white dark:bg-white dark:text-black">Register demo</button></div></form>}
    </section>);
}
