"use client"

import type { ComponentType } from "react"
import { TrendingUp, TrendingDown } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface StatCardProps {
  label: string
  value: string | number
  icon: ComponentType<{ className?: string }>
  trend?: { value: number; label: string }
  variant?: "default" | "warning" | "success" | "destructive"
}

const VARIANT_ICON_CLASSES: Record<NonNullable<StatCardProps["variant"]>, string> = {
  default:     "bg-primary/10 text-primary",
  warning:     "bg-amber-100 text-amber-600",
  success:     "bg-green-100 text-green-600",
  destructive: "bg-red-100 text-red-600",
}

export function StatCard({
  label,
  value,
  icon: Icon,
  trend,
  variant = "default",
}: StatCardProps) {
  const isPositiveTrend = trend && trend.value >= 0

  return (
    <Card className="gap-0 py-0">
      <CardContent className="flex flex-col gap-3 px-4 py-4">
        <div className="flex items-start justify-between gap-3">
          {/* Icon */}
          <div
            className={cn(
              "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
              VARIANT_ICON_CLASSES[variant]
            )}
          >
            <Icon className="h-5 w-5" />
          </div>

          {/* Trend */}
          {trend && (
            <div
              className={cn(
                "flex items-center gap-0.5 text-xs font-medium",
                isPositiveTrend ? "text-green-600" : "text-red-600"
              )}
            >
              {isPositiveTrend ? (
                <TrendingUp className="h-3 w-3" />
              ) : (
                <TrendingDown className="h-3 w-3" />
              )}
              <span>
                {isPositiveTrend ? "+" : ""}
                {trend.value}%
              </span>
            </div>
          )}
        </div>

        {/* Value */}
        <div className="text-xl sm:text-2xl font-bold tabular-nums text-foreground">
          {value}
        </div>

        {/* Label + trend label */}
        <div className="flex flex-col gap-0.5">
          <span className="text-xs sm:text-sm text-muted-foreground">{label}</span>
          {trend && (
            <span className="text-[10px] text-muted-foreground">{trend.label}</span>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
