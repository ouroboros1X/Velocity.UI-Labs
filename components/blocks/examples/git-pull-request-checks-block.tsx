"use client"

import { GitPullRequestChecksBlock, type GitPullRequestChecksBlockVariant } from "@/components/velocity/library/blocks/ai-assistants/git-pull-request-checks-block"

export function Demo({ variant = "Checks" }: { variant?: string }) {
  return <GitPullRequestChecksBlock variant={variant as GitPullRequestChecksBlockVariant} />
}

export default Demo
