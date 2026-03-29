import { RoleShell } from "@/components/layout/role-shell"
import type { ReactNode } from "react"

export default function GovernmentLayout({ children }: { children: ReactNode }) {
  return <RoleShell role="government">{children}</RoleShell>
}
