"use client"

import { useState, useMemo } from "react"
import { PageTitle } from "@/components/layout/page-title"
import { FilterBar } from "@/components/data/filter-bar"
import { CarrierCard } from "@/components/domain/carrier-card"
import { EmptyState } from "@/components/data/empty-state"
import { useI18n } from "@/lib/i18n"
import { MOCK_CARRIERS } from "@/lib/mock"

const RATING_OPTIONS = [
  { value: "4",   ar: "4+ نجوم",   en: "4+ Stars" },
  { value: "4.5", ar: "4.5+ نجوم", en: "4.5+ Stars" },
]

export default function ShipperCarriersPage() {
  const { locale } = useI18n()
  const isAr = locale === "ar"

  const [search, setSearch]           = useState("")
  const [regionFilter, setRegion]     = useState("")
  const [ratingFilter, setRating]     = useState("")

  // Derive unique regions from mock data
  const allRegions = useMemo(() => {
    const regions = new Set(MOCK_CARRIERS.map((c) => c.region))
    return Array.from(regions).sort((a, b) => a.localeCompare(b, "ar"))
  }, [])

  const regionOptions = allRegions.map((r) => ({ value: r, label: r }))

  const activeCarriers = useMemo(
    () => MOCK_CARRIERS.filter((c) => c.status === "active"),
    []
  )

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return activeCarriers.filter((c) => {
      if (q) {
        const nameAr = c.name.toLowerCase()
        const nameEn = c.nameEn.toLowerCase()
        if (!nameAr.includes(q) && !nameEn.includes(q)) return false
      }
      if (regionFilter && c.region !== regionFilter) return false
      if (ratingFilter && c.rating < Number(ratingFilter)) return false
      return true
    })
  }, [activeCarriers, search, regionFilter, ratingFilter])

  function handleReset() {
    setSearch("")
    setRegion("")
    setRating("")
  }

  return (
    <div className="flex flex-col">
      <PageTitle
        title={isAr ? "الناقلون" : "Carriers"}
        description={
          isAr
            ? `${activeCarriers.length} ناقل نشط — تصفح واختر الناقل المناسب`
            : `${activeCarriers.length} active carriers — browse and find the right carrier`
        }
      />

      <div className="flex flex-col gap-6 p-6">
        <FilterBar
          searchPlaceholder={isAr ? "بحث باسم الناقل…" : "Search by carrier name…"}
          searchValue={search}
          onSearchChange={setSearch}
          filters={[
            {
              key: "region",
              placeholder: isAr ? "جميع المناطق" : "All Regions",
              options: regionOptions,
              value: regionFilter,
              onChange: setRegion,
            },
            {
              key: "rating",
              placeholder: isAr ? "جميع التقييمات" : "All Ratings",
              options: RATING_OPTIONS.map((o) => ({
                value: o.value,
                label: isAr ? o.ar : o.en,
              })),
              value: ratingFilter,
              onChange: setRating,
            },
          ]}
          onReset={handleReset}
          resultCount={filtered.length}
        />

        {filtered.length === 0 ? (
          <EmptyState
            title={isAr ? "لا يوجد ناقلون" : "No carriers found"}
            description={
              isAr
                ? "لا يوجد ناقلون يطابقون معايير البحث"
                : "No carriers match the current filters"
            }
            action={
              search || regionFilter || ratingFilter
                ? { label: isAr ? "إعادة ضبط الفلاتر" : "Reset filters", onClick: handleReset }
                : undefined
            }
          />
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {filtered.map((carrier) => (
              <CarrierCard key={carrier.id} carrier={carrier} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
