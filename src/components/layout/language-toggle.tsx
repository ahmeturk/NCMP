"use client"

import { useI18n } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { Languages } from "lucide-react"

export function LanguageToggle() {
  const { locale, setLocale } = useI18n()

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => setLocale(locale === "ar" ? "en" : "ar")}
      className="gap-1.5 text-xs"
    >
      <Languages className="h-4 w-4" />
      {locale === "ar" ? "EN" : "عربي"}
    </Button>
  )
}
