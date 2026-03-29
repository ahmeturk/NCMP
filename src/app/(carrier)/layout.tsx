import { RoleShell } from "@/components/layout/role-shell"
import type { ReactNode } from "react"

export default function CarrierLayout({ children }: { children: ReactNode }) {
  return <RoleShell role="carrier">{children}</RoleShell>
}
