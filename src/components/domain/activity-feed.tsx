"use client"

import {
  Package,
  CheckCircle,
  AlertTriangle,
  Truck,
  ArrowRight,
} from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { useI18n } from "@/lib/i18n"
import { cn } from "@/lib/utils"

export interface ActivityItem {
  id: string
  type:
    | "shipment_created"
    | "shipment_delivered"
    | "exception_raised"
    | "carrier_joined"
    | "status_changed"
  description: string
  descriptionEn: string
  timestamp: string
  relatedId?: string
}

interface ActivityFeedProps {
  items: ActivityItem[]
  maxItems?: number
}

const TYPE_ICON: Record<ActivityItem["type"], typeof Package> = {
  shipment_created:   Package,
  shipment_delivered: CheckCircle,
  exception_raised:   AlertTriangle,
  carrier_joined:     Truck,
  status_changed:     ArrowRight,
}

const TYPE_ICON_CLASSES: Record<ActivityItem["type"], string> = {
  shipment_created:   "text-blue-500",
  shipment_delivered: "text-green-500",
  exception_raised:   "text-red-500",
  carrier_joined:     "text-primary",
  status_changed:     "text-amber-500",
}

// Fixed "now" for deterministic relative time in the demo
const DEMO_NOW = new Date("2026-03-29T12:00:00Z")

function relativeTime(iso: string, locale: "ar" | "en"): string {
  const then = new Date(iso)
  const diffMs = DEMO_NOW.getTime() - then.getTime()
  const diffSec = Math.floor(diffMs / 1000)
  const diffMin = Math.floor(diffSec / 60)
  const diffHour = Math.floor(diffMin / 60)
  const diffDay = Math.floor(diffHour / 24)

  if (locale === "ar") {
    if (diffSec < 60)  return "منذ لحظات"
    if (diffMin < 60)  return `منذ ${diffMin} دقيقة`
    if (diffHour < 24) return `منذ ${diffHour} ساعة`
    return `منذ ${diffDay} يوم`
  } else {
    if (diffSec < 60)  return "just now"
    if (diffMin < 60)  return `${diffMin} min ago`
    if (diffHour < 24) return `${diffHour}h ago`
    return `${diffDay}d ago`
  }
}

export function ActivityFeed({ items, maxItems = 20 }: ActivityFeedProps) {
  const { locale } = useI18n()

  const visible = items.slice(0, maxItems)

  if (visible.length === 0) {
    return (
      <p className="py-6 text-center text-sm text-muted-foreground">
        {locale === "ar" ? "لا توجد نشاطات حديثة" : "No recent activity"}
      </p>
    )
  }

  return (
    <ul className="flex flex-col">
      {visible.map((item, index) => {
        const Icon = TYPE_ICON[item.type]
        const iconClass = TYPE_ICON_CLASSES[item.type]
        const description = locale === "ar" ? item.description : item.descriptionEn
        const time = relativeTime(item.timestamp, locale)
        const isLast = index === visible.length - 1

        return (
          <li key={item.id}>
            <div className="flex items-start gap-3 py-3">
              {/* Icon */}
              <div
                className={cn(
                  "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted",
                  iconClass
                )}
              >
                <Icon className="h-3.5 w-3.5" />
              </div>

              {/* Text */}
              <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                <p className="text-sm leading-snug text-foreground">{description}</p>
                {item.relatedId && (
                  <span className="font-mono text-[10px] text-muted-foreground">
                    {item.relatedId}
                  </span>
                )}
              </div>

              {/* Relative time */}
              <span className="shrink-0 text-[10px] text-muted-foreground">{time}</span>
            </div>

            {!isLast && <Separator />}
          </li>
        )
      })}
    </ul>
  )
}
