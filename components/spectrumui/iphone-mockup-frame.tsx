"use client";

import React, { useState } from "react";

export interface IphoneMockupFrameProps {
  title?: string;
  className?: string;
}

export function IphoneMockupFrame({ title = "Velocity Mobile", className = "" }: IphoneMockupFrameProps) {
  const [darkScreen, setDarkScreen] = useState(true);

  return (
    <div className={`inline-flex flex-col items-center gap-2 ${className}`}>
      <div className="relative h-64 w-36 rounded-[26px] border-4 border-zinc-800 bg-zinc-900 p-2 shadow-xl">
        <div className="mx-auto mb-2 h-3 w-12 rounded-full bg-black" />
        <div
          className={`flex h-[212px] flex-col justify-between rounded-[18px] p-3 text-xs transition-colors ${
            darkScreen ? "bg-zinc-950 text-white" : "bg-zinc-50 text-zinc-900"
          }`}
        >
          <div>
            <span className="font-mono text-[9px] text-indigo-500">LIVE</span>
            <div className="mt-1 font-semibold leading-tight">{title}</div>
          </div>
          <button
            type="button"
            onClick={() => setDarkScreen((d) => !d)}
            className="rounded-lg bg-indigo-600 px-2 py-1 text-[10px] font-medium text-white"
          >
            {darkScreen ? "Light screen" : "Dark screen"}
          </button>
        </div>
      </div>
    </div>
  );
}
