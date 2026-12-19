"use client"

import { TestResults, type TestSuite } from "@/components/spectrumui/test-results"

const SUITES: readonly TestSuite[] = [
  {
    id: "auth",
    name: "Authentication Flow",
    file: "tests/auth.spec.ts",
    cases: [
      { id: "a1", name: "signs in with valid session token", status: "passed", durationMs: 32 },
      {
        id: "a2",
        name: "rejects expired refresh token",
        status: "failed",
        durationMs: 41,
        error: "Expected status 401, received 200\n  at tests/auth.spec.ts:58:12",
      },
    ],
  },
  {
    id: "registry",
    name: "Registry Schema",
    file: "tests/registry.spec.ts",
    cases: [
      { id: "r1", name: "resolves all component entry points", status: "passed", durationMs: 18 },
      { id: "r2", name: "validates optional peer hints", status: "skipped", durationMs: 0 },
    ],
  },
]

export default function TestResultsDemo() {
  return (
    <div className="mx-auto w-full max-w-xl p-4">
      <TestResults suites={SUITES} />
    </div>
  )
}
