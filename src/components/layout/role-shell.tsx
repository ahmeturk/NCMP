"use client"

import type { ReactNode } from "react"
import type { UserRole } from "@/lib/types/user"
import { Header } from "./header"
import { Sidebar } from "./sidebar"

export function RoleShell({ role, children }: { role: UserRole; children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="flex flex-1">
        <Sidebar role={role} />
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  )
}
