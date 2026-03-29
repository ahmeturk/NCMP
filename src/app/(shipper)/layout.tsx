import { RoleShell } from "@/components/layout/role-shell"
import type { ReactNode } from "react"

export default function ShipperLayout({ children }: { children: ReactNode }) {
  return <RoleShell role="shipper">{children}</RoleShell>
}
