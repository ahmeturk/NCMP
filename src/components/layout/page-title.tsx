"use client"

import type { ReactNode } from "react"

interface PageTitleProps {
  title: string
  description?: string
  actions?: ReactNode
}

export function PageTitle({ title, description, actions }: PageTitleProps) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border bg-card px-4 py-3 sm:px-6 sm:py-4">
      <div className="min-w-0">
        <h2 className="text-base font-semibold sm:text-lg truncate">{title}</h2>
        {description && (
          <p className="mt-0.5 text-xs sm:text-sm text-muted-foreground line-clamp-2">{description}</p>
        )}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  )
}
