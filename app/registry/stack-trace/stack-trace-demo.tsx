"use client"

import { StackTrace, type StackFrame } from "@/components/spectrumui/stack-trace"

const FRAMES: readonly StackFrame[] = [
  {
    fn: "parseConfig",
    file: "src/config/loader.ts",
    line: 42,
    column: 17,
    snippet: "const parsed = JSON.parse(raw)\nif (!parsed.registryUrl) throw new TypeError('Missing registryUrl')",
  },
  {
    fn: "initializeWorkspace",
    file: "src/app/bootstrap.ts",
    line: 19,
    column: 8,
  },
  {
    fn: "executeTask",
    file: "node_modules/task-runner/dist/index.js",
    line: 214,
    column: 11,
    internal: true,
  },
  {
    fn: "processTicksAndRejections",
    file: "node:internal/process/task_queues",
    line: 95,
    column: 5,
    internal: true,
  },
]

export default function StackTraceDemo() {
  return (
    <div className="mx-auto w-full max-w-xl p-4">
      <StackTrace
        errorName="TypeError"
        message="Missing registryUrl in velocity.config.json"
        timestamp="14:02:11"
        frames={FRAMES}
      />
    </div>
  )
}
