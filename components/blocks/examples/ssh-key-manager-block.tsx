"use client"

import { SshKeyManagerBlock, type SshKeyManagerBlockVariant } from "@/components/spectrumui/blocks/tables/ssh-key-manager-block"

export function Demo({ variant = "List" }: { variant?: string }) {
  return <SshKeyManagerBlock variant={variant as SshKeyManagerBlockVariant} />
}

export default Demo
