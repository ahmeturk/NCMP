"use client"

import { Search, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useI18n } from "@/lib/i18n"

interface FilterOption {
  value: string
  label: string
}

interface FilterBarProps {
  searchPlaceholder?: string
  searchValue: string
  onSearchChange: (v: string) => void
  filters?: Array<{
    key: string
    placeholder: string
    options: FilterOption[]
    value: string
    onChange: (v: string) => void
  }>
  onReset?: () => void
  resultCount?: number
}

export function FilterBar({
  searchPlaceholder,
  searchValue,
  onSearchChange,
  filters = [],
  onReset,
  resultCount,
}: FilterBarProps) {
  const { t, locale } = useI18n()

  const isRtl = locale === "ar"
  const hasActiveFilters =
    searchValue.length > 0 || filters.some((f) => f.value !== "")

  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Search input */}
      <div className="relative flex-1 min-w-[180px] sm:min-w-48">
        <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        <Input
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={searchPlaceholder ?? (isRtl ? "بحث..." : "Search...")}
          className="ps-9"
        />
      </div>

      {/* Dynamic filter selects */}
      {filters.map((filter) => (
        <Select
          key={filter.key}
          value={filter.value || "__all__"}
          onValueChange={(v) => filter.onChange(v === "__all__" ? "" : v)}
        >
          <SelectTrigger className="w-36 sm:w-44">
            <SelectValue placeholder={filter.placeholder} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="__all__">{filter.placeholder}</SelectItem>
            {filter.options.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ))}

      {/* Reset button — only shown when a filter is active */}
      {hasActiveFilters && onReset && (
        <Button variant="ghost" size="sm" onClick={onReset} className="gap-1.5">
          <X className="h-4 w-4" />
          {isRtl ? "إعادة ضبط" : "Reset"}
        </Button>
      )}

      {/* Result count — pushed to the end */}
      {resultCount !== undefined && (
        <span className="ms-auto text-sm text-muted-foreground tabular-nums">
          {isRtl ? `${resultCount} نتيجة` : `${resultCount} results`}
        </span>
      )}
    </div>
  )
}
