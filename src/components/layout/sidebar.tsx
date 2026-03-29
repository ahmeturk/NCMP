"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useI18n } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import type { UserRole } from "@/lib/types/user"
import type { LucideIcon } from "lucide-react"
import {
  LayoutDashboard,
  Package,
  PackagePlus,
  Truck,
  Users,
  ClipboardList,
  AlertTriangle,
  BarChart3,
  Map,
  Eye,
  Settings,
} from "lucide-react"

interface NavItem {
  labelKey: string
  href: string
  icon: LucideIcon
}

const NAV_CONFIG: Record<UserRole, NavItem[]> = {
  shipper: [
    { labelKey: "nav.dashboard",      href: "/shipper/dashboard",         icon: LayoutDashboard },
    { labelKey: "nav.createShipment", href: "/shipper/shipments/create",  icon: PackagePlus },
    { labelKey: "nav.shipments",      href: "/shipper/shipments",         icon: Package },
    { labelKey: "nav.carriers",       href: "/shipper/carriers",          icon: Truck },
    { labelKey: "nav.settings",       href: "/shipper/settings",          icon: Settings },
  ],
  carrier: [
    { labelKey: "nav.dashboard",      href: "/carrier/dashboard",  icon: LayoutDashboard },
    { labelKey: "nav.availableLoads", href: "/carrier/loads",      icon: ClipboardList },
    { labelKey: "nav.shipments",      href: "/carrier/shipments",  icon: Package },
    { labelKey: "nav.fleet",          href: "/carrier/fleet",      icon: Truck },
    { labelKey: "nav.drivers",        href: "/carrier/drivers",    icon: Users },
    { labelKey: "nav.settings",       href: "/carrier/settings",   icon: Settings },
  ],
  operator: [
    { labelKey: "nav.dashboard",   href: "/operator/dashboard",  icon: LayoutDashboard },
    { labelKey: "nav.shipments",   href: "/operator/shipments",  icon: Package },
    { labelKey: "nav.exceptions",  href: "/operator/exceptions", icon: AlertTriangle },
    { labelKey: "nav.reports",     href: "/operator/reports",    icon: BarChart3 },
    { labelKey: "nav.settings",    href: "/operator/settings",   icon: Settings },
  ],
  government: [
    { labelKey: "nav.nationalDashboard",  href: "/government/dashboard", icon: LayoutDashboard },
    { labelKey: "nav.regionalActivity",   href: "/government/regional",  icon: Map },
    { labelKey: "nav.shipmentOversight",  href: "/government/shipments", icon: Eye },
    { labelKey: "nav.reports",            href: "/government/reports",   icon: BarChart3 },
  ],
}

interface SidebarProps {
  role: UserRole
  /** Called when a nav link is clicked (used by mobile drawer to close itself) */
  onClose?: () => void
}

export function Sidebar({ role, onClose }: SidebarProps) {
  const { t, locale } = useI18n()
  const pathname = usePathname()
  const items = NAV_CONFIG[role]

  return (
    <aside className="sticky top-14 flex h-[calc(100vh-3.5rem)] w-[240px] flex-col border-e border-sidebar-border bg-sidebar text-sidebar-foreground">
      <div className="px-4 py-4">
        <p className="text-[10px] font-semibold uppercase text-sidebar-foreground/40">
          {t(`roles.${role}`)}
        </p>
      </div>

      <nav className="flex-1 space-y-0.5 px-3 pb-4">
        {items.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {t(item.labelKey)}
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-sidebar-border px-4 py-3">
        <p className="text-[10px] text-sidebar-foreground/30">
          {locale === "ar" ? "الإصدار 1.0 — عرض تجريبي" : "v1.0 — Demo"}
        </p>
      </div>
    </aside>
  )
}
