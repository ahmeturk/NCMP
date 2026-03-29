"use client"

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react"
import type { User, UserRole } from "@/lib/types/user"
import { ROLE_PATHS } from "@/lib/types/user"
import { useRouter } from "next/navigation"

const MOCK_USERS: Record<UserRole, User> = {
  shipper: {
    id: "u-shipper-001",
    name: "Ahmad Al-Rashid",
    nameAr: "أحمد الرشيد",
    email: "ahmad@shipper.sy",
    role: "shipper",
  },
  carrier: {
    id: "u-carrier-001",
    name: "Khalid Transport Co.",
    nameAr: "شركة خالد للنقل",
    email: "khalid@carrier.sy",
    role: "carrier",
  },
  operator: {
    id: "u-operator-001",
    name: "Sara Operations",
    nameAr: "سارة العمليات",
    email: "sara@ncmp.gov.sy",
    role: "operator",
  },
  government: {
    id: "u-gov-001",
    name: "Ministry of Transport",
    nameAr: "وزارة النقل",
    email: "monitor@mot.gov.sy",
    role: "government",
  },
}

interface AuthContextValue {
  user: User | null
  isAuthenticated: boolean
  login: (role: UserRole) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

function getStoredUser(): User | null {
  if (typeof window === "undefined") return null
  const stored = localStorage.getItem("ncmp-user")
  if (!stored) return null
  try {
    return JSON.parse(stored) as User
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const router = useRouter()

  useEffect(() => {
    setUser(getStoredUser())
  }, [])

  const login = useCallback(
    (role: UserRole) => {
      const mockUser = MOCK_USERS[role]
      localStorage.setItem("ncmp-user", JSON.stringify(mockUser))
      setUser(mockUser)
      router.push(ROLE_PATHS[role])
    },
    [router]
  )

  const logout = useCallback(() => {
    localStorage.removeItem("ncmp-user")
    setUser(null)
    router.push("/login")
  }, [router])

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
