"use client";

import React, { useMemo, useState } from "react";
import { Network } from "lucide-react";

export interface IpSubnetCalculatorProps {
  className?: string;
}

function ipToInt(ip: string): number | null {
  const parts = ip.trim().split(".");
  if (parts.length !== 4) return null;
  let res = 0;
  for (const p of parts) {
    const n = Number(p);
    if (!Number.isInteger(n) || n < 0 || n > 255) return null;
    res = (res << 8) | n;
  }
  return res >>> 0;
}

function intToIp(num: number): string {
  return [(num >>> 24) & 255, (num >>> 16) & 255, (num >>> 8) & 255, num & 255].join(".");
}

export function IpSubnetCalculator({ className = "" }: IpSubnetCalculatorProps) {
  const [ip, setIp] = useState("10.24.16.5");
  const [prefix, setPrefix] = useState(24);

  const info = useMemo(() => {
    const raw = ipToInt(ip);
    if (raw === null) return null;
    const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
    const network = (raw & mask) >>> 0;
    const broadcast = (network | (~mask >>> 0)) >>> 0;
    const usable = prefix >= 31 ? (prefix === 32 ? 1 : 2) : Math.pow(2, 32 - prefix) - 2;
    return {
      network: intToIp(network),
      broadcast: intToIp(broadcast),
      netmask: intToIp(mask),
      usable: usable.toLocaleString(),
    };
  }, [ip, prefix]);

  return (
    <div
      className={`w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-4 text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 ${className}`}
    >
      <div className="flex items-center gap-2 pb-3 text-xs font-semibold">
        <Network className="h-4 w-4 text-indigo-500" />
        <span>CIDR Subnet Inspector</span>
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={ip}
          onChange={(e) => setIp(e.target.value)}
          className="h-9 flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 font-mono text-xs outline-none focus:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-900"
        />
        <select
          value={prefix}
          onChange={(e) => setPrefix(Number(e.target.value))}
          className="h-9 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-900"
        >
          {[16, 20, 22, 24, 26, 28, 30].map((p) => (
            <option key={p} value={p}>
              /{p}
            </option>
          ))}
        </select>
      </div>

      {info ? (
        <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
          <div className="rounded-lg bg-zinc-50 p-2 dark:bg-zinc-900">
            <div className="text-zinc-500">Network</div>
            <div className="font-mono font-semibold">{info.network}</div>
          </div>
          <div className="rounded-lg bg-zinc-50 p-2 dark:bg-zinc-900">
            <div className="text-zinc-500">Broadcast</div>
            <div className="font-mono font-semibold">{info.broadcast}</div>
          </div>
          <div className="rounded-lg bg-zinc-50 p-2 dark:bg-zinc-900">
            <div className="text-zinc-500">Netmask</div>
            <div className="font-mono font-semibold">{info.netmask}</div>
          </div>
          <div className="rounded-lg bg-zinc-50 p-2 dark:bg-zinc-900">
            <div className="text-zinc-500">Usable Hosts</div>
            <div className="font-mono font-semibold">{info.usable}</div>
          </div>
        </div>
      ) : (
        <p className="mt-3 text-xs text-rose-500">Enter a valid IPv4 address.</p>
      )}
    </div>
  );
}
