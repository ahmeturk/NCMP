"use client"

import { useI18n } from "@/lib/i18n"
import type { ShipmentStatus, TimelineEvent } from "@/lib/types/shipment"
import { cn } from "@/lib/utils"

interface ShipmentTimelineProps {
  timeline: TimelineEvent[]
  currentStatus: ShipmentStatus
}

const STATUS_LABELS: Record<ShipmentStatus, { ar: string; en: string }> = {
  pending:       { ar: "في الانتظار",          en: "Pending" },
  assigned:      { ar: "مُعيَّن",               en: "Assigned" },
  picked_up:     { ar: "تم الاستلام",           en: "Picked Up" },
  in_transit:    { ar: "في الطريق",             en: "In Transit" },
  at_checkpoint: { ar: "عند نقطة التفتيش",      en: "At Checkpoint" },
  delivered:     { ar: "تم التسليم",            en: "Delivered" },
  cancelled:     { ar: "ملغى",                  en: "Cancelled" },
  exception:     { ar: "استثناء",               en: "Exception" },
}

const ALL_STATUSES: ShipmentStatus[] = [
  "pending",
  "assigned",
  "picked_up",
  "in_transit",
  "at_checkpoint",
  "delivered",
]

const TERMINAL_STATUSES: ShipmentStatus[] = ["exception", "cancelled"]

function formatTimestamp(iso: string, locale: "ar" | "en"): string {
  const d = new Date(iso)
  const day = d.getDate().toString().padStart(2, "0")
  const month = d.toLocaleString("en-GB", { month: "short" })
  const year = d.getFullYear()
  const hours = d.getHours().toString().padStart(2, "0")
  const minutes = d.getMinutes().toString().padStart(2, "0")
  const sep = locale === "ar" ? "،" : ","
  return `${day} ${month} ${year}${sep} ${hours}:${minutes}`
}

export function ShipmentTimeline({ timeline, currentStatus }: ShipmentTimelineProps) {
  const { locale } = useI18n()

  // Build a map of completed status → event for quick lookup
  const eventMap = new Map<ShipmentStatus, TimelineEvent>()
  for (const event of timeline) {
    eventMap.set(event.status, event)
  }

  const isTerminal = TERMINAL_STATUSES.includes(currentStatus)

  // Build the list of steps to display
  const steps: Array<{ status: ShipmentStatus; event: TimelineEvent | null; state: "completed" | "current" | "future" }> = []

  for (const status of ALL_STATUSES) {
    const event = eventMap.get(status) ?? null
    let state: "completed" | "current" | "future"

    if (event) {
      state = status === currentStatus ? "current" : "completed"
    } else if (status === currentStatus) {
      state = "current"
    } else {
      state = "future"
    }

    steps.push({ status, event, state })

    // Stop showing future steps once we've hit the current non-terminal status
    if (status === currentStatus && !isTerminal) break
  }

  // If terminal, also show the terminal event
  if (isTerminal) {
    const terminalEvent = eventMap.get(currentStatus) ?? null
    steps.push({ status: currentStatus, event: terminalEvent, state: "current" })
  }

  // Append remaining future steps only for non-terminal shipments
  if (!isTerminal) {
    const currentIndex = ALL_STATUSES.indexOf(currentStatus)
    for (let i = currentIndex + 1; i < ALL_STATUSES.length; i++) {
      steps.push({ status: ALL_STATUSES[i], event: null, state: "future" })
    }
  }

  const lastIndex = steps.length - 1

  return (
    <ol className="flex flex-col">
      {steps.map(({ status, event, state }, index) => {
        const isLast = index === lastIndex
        const label = STATUS_LABELS[status][locale]

        return (
          <li key={`${status}-${index}`} className="relative flex gap-3">
            {/* Vertical connector line */}
            {!isLast && (
              <div
                className={cn(
                  "absolute start-[11px] top-6 bottom-0 w-0.5",
                  state === "completed" ? "bg-primary/40" : "bg-border"
                )}
                aria-hidden
              />
            )}

            {/* Dot */}
            <div className="relative z-10 mt-1 flex h-6 w-6 shrink-0 items-center justify-center">
              {state === "completed" && (
                <span className="h-3 w-3 rounded-full bg-primary" />
              )}
              {state === "current" && (
                <span className="h-3 w-3 rounded-full border-2 border-primary bg-primary/20" />
              )}
              {state === "future" && (
                <span className="h-3 w-3 rounded-full border-2 border-border bg-background" />
              )}
            </div>

            {/* Content */}
            <div className={cn("flex flex-col gap-0.5 pb-5", isLast && "pb-0")}>
              <span
                className={cn(
                  "text-sm font-medium",
                  state === "future" ? "text-muted-foreground" : "text-foreground"
                )}
              >
                {label}
              </span>

              {event && (
                <>
                  <span className="text-xs text-muted-foreground">{event.location}</span>
                  <span className="font-mono text-[10px] text-muted-foreground">
                    {formatTimestamp(event.timestamp, locale)}
                  </span>
                  {event.note && (
                    <span className="mt-0.5 text-xs italic text-muted-foreground">
                      {event.note}
                    </span>
                  )}
                </>
              )}
            </div>
          </li>
        )
      })}
    </ol>
  )
}
