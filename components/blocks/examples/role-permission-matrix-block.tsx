"use client"

import { RolePermissionMatrixBlock, type RolePermissionMatrixBlockVariant } from "@/components/velocity/library/blocks/tables/role-permission-matrix-block"

export function Demo({ variant = "Default" }: { variant?: string }) {
  return <RolePermissionMatrixBlock variant={variant as RolePermissionMatrixBlockVariant} />
}

export default Demo
