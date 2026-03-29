"use client"

import { useState } from "react"
import Image from "next/image"
import { useAuth } from "@/lib/auth"
import { useI18n } from "@/lib/i18n"
import { LanguageToggle } from "@/components/layout/language-toggle"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { UserRole } from "@/lib/types/user"
import { ROLE_LABELS } from "@/lib/types/user"
import { LogIn, HelpCircle } from "lucide-react"

export default function LoginPage() {
  const { login } = useAuth()
  const { t, locale } = useI18n()
  const [role, setRole] = useState<UserRole>("shipper")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    login(role)
  }

  return (
    <div className="flex min-h-screen">
      {/* Hero panel — dark green, matches logo */}
      <div className="hidden flex-1 flex-col items-center justify-center bg-[oklch(0.18_0.04_165)] text-white lg:flex">
        <Image
          src="/images/logo.jpg"
          alt="NCMP"
          width={120}
          height={120}
          className="mb-8 rounded-xl"
        />
        <h1 className="text-center text-2xl font-bold leading-relaxed">
          {t("app.name")}
        </h1>
        <p className="mt-3 max-w-md text-center text-sm text-white/60">
          {locale === "ar"
            ? "منصة رقمية وطنية لإدارة حركة الشحن والنقل"
            : "A national digital platform for cargo and transport management"}
        </p>
      </div>

      {/* Login form */}
      <div className="flex flex-1 flex-col items-center justify-center bg-background px-6">
        <div className="absolute end-4 top-4">
          <LanguageToggle />
        </div>

        <div className="mb-8 lg:hidden">
          <Image
            src="/images/logo.jpg"
            alt="NCMP"
            width={64}
            height={64}
            className="mx-auto rounded-lg"
          />
        </div>

        <Card className="w-full max-w-sm p-6">
          <h2 className="mb-1 text-lg font-semibold">{t("auth.login")}</h2>
          <p className="mb-6 text-sm text-muted-foreground">{t("auth.welcome")}</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">{t("auth.username")}</Label>
              <Input
                id="username"
                defaultValue="demo"
                placeholder={t("auth.username")}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">{t("auth.password")}</Label>
              <Input
                id="password"
                type="password"
                defaultValue="demo1234"
                placeholder={t("auth.password")}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="role">{t("auth.role")}</Label>
              <Select value={role} onValueChange={(v) => setRole(v as UserRole)}>
                <SelectTrigger id="role">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(Object.entries(ROLE_LABELS) as [UserRole, { ar: string; en: string }][]).map(
                    ([key, labels]) => (
                      <SelectItem key={key} value={key}>
                        {locale === "ar" ? labels.ar : labels.en}
                      </SelectItem>
                    )
                  )}
                </SelectContent>
              </Select>
            </div>

            <Button type="submit" className="w-full">
              <LogIn className="me-2 h-4 w-4" />
              {t("auth.signIn")}
            </Button>
          </form>

          <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
            <button type="button" className="hover:underline">
              {t("auth.forgotPassword")}
            </button>
            <button type="button" className="flex items-center gap-1 hover:underline">
              <HelpCircle className="h-3 w-3" />
              {t("auth.contactSupport")}
            </button>
          </div>
        </Card>
      </div>
    </div>
  )
}
