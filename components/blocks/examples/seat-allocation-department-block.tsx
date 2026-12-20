"use client"

import { SeatAllocationDepartmentBlock, type SeatAllocationDepartmentBlockVariant } from "@/components/velocity/library/blocks/pricing/seat-allocation-department-block"

export function Demo({ variant = "Departments" }: { variant?: string }) {
  return <SeatAllocationDepartmentBlock variant={variant as SeatAllocationDepartmentBlockVariant} />
}

export default Demo
