import { RoleShell } from "@/components/layout/role-shell"
import type { ReactNode } from "react"

export default function OperatorLayout({ children }: { children: ReactNode }) {
  return <RoleShell role="operator">{children}</RoleShell>
}
