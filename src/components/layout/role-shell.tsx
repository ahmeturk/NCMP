"use client"

import { useState } from "react"
import type { ReactNode } from "react"
import type { UserRole } from "@/lib/types/user"
import { useI18n } from "@/lib/i18n"
import { Header } from "./header"
import { Sidebar } from "./sidebar"
import { Sheet, SheetContent } from "@/components/ui/sheet"

export function RoleShell({ role, children }: { role: UserRole; children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { locale } = useI18n()

  return (
    <div className="flex min-h-screen flex-col">
      <Header onMenuClick={() => setSidebarOpen(true)} />

      <div className="flex flex-1 overflow-hidden">
        {/* Desktop sidebar — always visible at md+ */}
        <div className="hidden md:flex shrink-0">
          <Sidebar role={role} />
        </div>

        {/* Mobile drawer — slides from the correct edge for LTR/RTL */}
        <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
          <SheetContent
            side={locale === "ar" ? "right" : "left"}
            className="w-[260px] p-0 border-none [&>button]:hidden"
          >
            <Sidebar role={role} onClose={() => setSidebarOpen(false)} />
          </SheetContent>
        </Sheet>

        {/* min-w-0 prevents flex children from overflowing on mobile */}
        <main className="flex-1 overflow-auto min-w-0">{children}</main>
      </div>
    </div>
  )
}
