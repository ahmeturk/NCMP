"use client"

import Image from "next/image"
import { useI18n } from "@/lib/i18n"
import { useAuth } from "@/lib/auth"
import { LanguageToggle } from "./language-toggle"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Bell, LogOut, Menu, User } from "lucide-react"

interface HeaderProps {
  onMenuClick?: () => void
}

export function Header({ onMenuClick }: HeaderProps) {
  const { t, locale } = useI18n()
  const { user, logout } = useAuth()

  const displayName = locale === "ar" ? user?.nameAr : user?.name

  return (
    <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-border bg-card px-3 sm:px-6">
      <div className="flex items-center gap-2">
        {/* Hamburger — mobile only, hidden on md+ */}
        {onMenuClick && (
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden shrink-0"
            onClick={onMenuClick}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </Button>
        )}

        <Image
          src="/images/logo.jpg"
          alt="NCMP"
          width={32}
          height={32}
          className="rounded-sm shrink-0"
        />
        <div className="hidden sm:block">
          <h1 className="text-sm font-semibold leading-tight">{t("app.name")}</h1>
        </div>
      </div>

      <div className="flex items-center gap-1 sm:gap-2">
        <LanguageToggle />

        <Button variant="ghost" size="icon" className="relative shrink-0">
          <Bell className="h-4 w-4" />
          <span className="absolute -top-0.5 end-0.5 h-2 w-2 rounded-full bg-destructive" />
        </Button>

        {user && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="gap-2 px-2">
                <Avatar className="h-7 w-7 shrink-0">
                  <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                    {displayName?.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <span className="hidden text-sm md:inline-block max-w-[120px] truncate">
                  {displayName}
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuItem>
                <User className="me-2 h-4 w-4" />
                {t("nav.profile")}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={logout} className="text-destructive">
                <LogOut className="me-2 h-4 w-4" />
                {t("nav.logout")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </header>
  )
}
