"use client"

import type { ReactNode } from "react"

interface PageTitleProps {
  title: string
  description?: string
  actions?: ReactNode
}

export function PageTitle({ title, description, actions }: PageTitleProps) {
  return (
    <div className="flex items-center justify-between border-b border-border bg-card px-6 py-4">
      <div>
        <h2 className="text-lg font-semibold">{title}</h2>
        {description && (
          <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  )
}
