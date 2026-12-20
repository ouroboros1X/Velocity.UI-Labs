"use client"

import { TeamDirectoryInviteBlock, type TeamDirectoryInviteBlockVariant } from "@/components/velocity/library/blocks/tables/team-directory-invite-block"

export function Demo({ variant = "Directory" }: { variant?: string }) {
  return <TeamDirectoryInviteBlock variant={variant as TeamDirectoryInviteBlockVariant} />
}

export default Demo
