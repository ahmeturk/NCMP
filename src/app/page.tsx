"use client"

import Image from "next/image"
import { useState } from "react"
import { useAuth } from "@/lib/auth"
import { useI18n } from "@/lib/i18n"
import { LanguageToggle } from "@/components/layout/language-toggle"
import { HeroMap } from "@/components/map/hero-map"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Package,
  Truck,
  LayoutDashboard,
  Eye,
  Loader2,
  ArrowLeft,
  ArrowRight,
  Shield,
  Zap,
  BarChart3,
  MapPin,
  CheckCircle2,
  Globe,
  Lock,
  Activity,
  ChevronRight,
  Radio,
  GitMerge,
  UserCheck,
  MonitorCheck,
  TrendingUp,
  Users,
  Route,
  Clock,
} from "lucide-react"
import type { UserRole } from "@/lib/types/user"

// ─── Live ticker items ────────────────────────────────────────────────────────
const TICKER_ITEMS = [
  { id: "NCMP-2026-00051", ar: "دمشق ← حلب", en: "Damascus → Aleppo",      statusAr: "في الطريق",       statusEn: "In Transit",   color: "#14b8a6" },
  { id: "NCMP-2026-00038", ar: "حمص ← اللاذقية", en: "Homs → Latakia",     statusAr: "تسليم مكتمل",    statusEn: "Delivered",    color: "#10b981" },
  { id: "NCMP-2026-00037", ar: "حلب ← دير الزور", en: "Aleppo → Deir ez-Zor", statusAr: "استلام البضاعة", statusEn: "Pickup",      color: "#f59e0b" },
  { id: "NCMP-2026-00044", ar: "طرطوس ← حماة",  en: "Tartus → Hama",       statusAr: "في الطريق",       statusEn: "In Transit",   color: "#14b8a6" },
  { id: "NCMP-2026-00029", ar: "درعا ← دمشق",   en: "Daraa → Damascus",    statusAr: "تسليم مكتمل",    statusEn: "Delivered",    color: "#10b981" },
  { id: "NCMP-2026-00052", ar: "اللاذقية ← حلب", en: "Latakia → Aleppo",  statusAr: "تسليم مكتمل",    statusEn: "Delivered",    color: "#10b981" },
  { id: "NCMP-2026-00048", ar: "القامشلي ← الرقة", en: "Qamishli → Raqqa", statusAr: "انطلقت الشحنة",  statusEn: "Departed",     color: "#3b82f6" },
  { id: "NCMP-2026-00013", ar: "إدلب ← حماة",   en: "Idlib → Hama",        statusAr: "استثناء نشط",    statusEn: "Exception",    color: "#ef4444" },
]

// ─── Role definitions ────────────────────────────────────────────────────────
const ROLES = [
  {
    role: "shipper" as UserRole,
    number: "01",
    code: "SHIP",
    icon: Package,
    accentColor: "#3b82f6",
    accentLight: "rgba(59,130,246,0.04)",
    accentBorder: "rgba(59,130,246,0.18)",
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    hoverShadow: "0 16px 48px rgba(59,130,246,0.16)",
    titleAr: "الشاحن",
    titleEn: "Shipper",
    descAr: "أنشئ شحناتك، تابع البضائع لحظةً بلحظة، وتواصل مع شبكة الناقلين المعتمدين",
    descEn: "Create shipments, track cargo in real time, and connect with certified carriers",
    featuresAr: ["إنشاء وإدارة الشحنات", "تتبع مباشر على الخريطة", "مطابقة تلقائية مع الناقلين"],
    featuresEn: ["Create & manage shipments", "Live map tracking", "Automatic carrier matching"],
    statNumAr: "٥٦",
    statNumEn: "56",
    statLabelAr: "شحنة نشطة",
    statLabelEn: "Active Shipments",
    demoUser: "ahmad@shipper.sy",
  },
  {
    role: "carrier" as UserRole,
    number: "02",
    code: "CARR",
    icon: Truck,
    accentColor: "#0d9488",
    accentLight: "rgba(13,148,136,0.04)",
    accentBorder: "rgba(13,148,136,0.18)",
    iconBg: "bg-teal-50",
    iconColor: "text-teal-600",
    hoverShadow: "0 16px 48px rgba(13,148,136,0.16)",
    titleAr: "الناقل",
    titleEn: "Carrier / Fleet",
    descAr: "اقبل الأحمال المتاحة، أدر أسطولك، وعيّن السائقين للرحلات",
    descEn: "Accept available loads, manage your fleet, and assign drivers to trips",
    featuresAr: ["لوحة الأحمال المتاحة", "إدارة السائقين والأسطول", "متابعة الرحلات النشطة"],
    featuresEn: ["Available loads board", "Driver & fleet management", "Active trip monitoring"],
    statNumAr: "١٥",
    statNumEn: "15",
    statLabelAr: "ناقل مرخّص",
    statLabelEn: "Licensed Carriers",
    demoUser: "khalid@carrier.sy",
  },
  {
    role: "operator" as UserRole,
    number: "03",
    code: "OPS",
    icon: LayoutDashboard,
    accentColor: "#7c3aed",
    accentLight: "rgba(124,58,237,0.04)",
    accentBorder: "rgba(124,58,237,0.18)",
    iconBg: "bg-violet-50",
    iconColor: "text-violet-600",
    hoverShadow: "0 16px 48px rgba(124,58,237,0.16)",
    titleAr: "مشغّل المنصة",
    titleEn: "Platform Operator",
    descAr: "إشراف وطني شامل — راقب، تدخّل، وحل الاستثناءات في الوقت الفعلي",
    descEn: "National oversight — monitor, intervene, and resolve exceptions in real time",
    featuresAr: ["برج التحكم الوطني", "إدارة وحل الاستثناءات", "تقارير وإحصاءات متقدمة"],
    featuresEn: ["National control tower", "Exception resolution workflow", "Advanced analytics"],
    statNumAr: "٣",
    statNumEn: "3",
    statLabelAr: "استثناء مفتوح",
    statLabelEn: "Open Exceptions",
    demoUser: "sara@ncmp.gov.sy",
  },
  {
    role: "government" as UserRole,
    number: "04",
    code: "GOV",
    icon: Eye,
    accentColor: "#059669",
    accentLight: "rgba(5,150,105,0.04)",
    accentBorder: "rgba(5,150,105,0.18)",
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    hoverShadow: "0 16px 48px rgba(5,150,105,0.16)",
    titleAr: "المراقب الحكومي",
    titleEn: "Government Monitor",
    descAr: "نافذة الرقابة الوطنية — بيانات شاملة وتقارير قابلة للتصدير",
    descEn: "National oversight window — comprehensive data and exportable reports",
    featuresAr: ["لوحة المراقبة الوطنية", "خرائط النشاط الإقليمي", "تقارير قابلة للتصدير"],
    featuresEn: ["National monitoring dashboard", "Regional activity maps", "Exportable reports"],
    statNumAr: "٩١٫٧٪",
    statNumEn: "91.7%",
    statLabelAr: "دقة التسليم",
    statLabelEn: "Delivery Accuracy",
    demoUser: "monitor@mot.gov.sy",
  },
]

// ─── Stats (with icons) ───────────────────────────────────────────────────────
const STATS = [
  { icon: Package,     num: "56",    labelAr: "شحنة نشطة",     labelEn: "Active Shipments"   },
  { icon: Truck,       num: "15",    labelAr: "ناقل مرخّص",    labelEn: "Licensed Carriers"  },
  { icon: Users,       num: "20",    labelAr: "سائق مسجّل",    labelEn: "Registered Drivers" },
  { icon: MapPin,      num: "12",    labelAr: "محافظة مغطّاة", labelEn: "Governorates"       },
  { icon: TrendingUp,  num: "91.7%", labelAr: "دقة التسليم",   labelEn: "Delivery Accuracy"  },
  { icon: Clock,       num: "3.2",   labelAr: "أيام توصيل",    labelEn: "Avg Delivery Days"  },
]

// ─── Platform workflow ────────────────────────────────────────────────────────
const WORKFLOW = [
  {
    step: "01",
    icon: Package,
    color: "#3b82f6",
    bg: "bg-blue-50",
    textColor: "text-blue-600",
    titleAr: "الشاحن يُنشئ الطلب",
    titleEn: "Shipper Creates Request",
    descAr: "تحديد المسار والبضاعة وجدول التسليم",
    descEn: "Define route, cargo, and delivery schedule",
  },
  {
    step: "02",
    icon: GitMerge,
    color: "#7c3aed",
    bg: "bg-violet-50",
    textColor: "text-violet-600",
    titleAr: "المنصة تُطابق الناقل",
    titleEn: "Platform Matches Carrier",
    descAr: "خوارزمية ذكية تختار أنسب الناقلين",
    descEn: "Smart algorithm selects the best carrier",
  },
  {
    step: "03",
    icon: UserCheck,
    color: "#0d9488",
    bg: "bg-teal-50",
    textColor: "text-teal-600",
    titleAr: "الناقل يقبل ويُسنّد",
    titleEn: "Carrier Accepts & Assigns",
    descAr: "قبول الحمولة وتعيين السائق للرحلة",
    descEn: "Accept the load and assign the driver",
  },
  {
    step: "04",
    icon: MonitorCheck,
    color: "#059669",
    bg: "bg-emerald-50",
    textColor: "text-emerald-600",
    titleAr: "الحكومة تُراقب الحركة",
    titleEn: "Government Monitors Flow",
    descAr: "رقابة وطنية لحظية على شبكة الشحن",
    descEn: "Real-time national oversight of the freight network",
  },
]

// ─── Capabilities ─────────────────────────────────────────────────────────────
const CAPABILITIES = [
  {
    icon: Shield,
    titleAr: "أمان وموثوقية",
    titleEn: "Security & Reliability",
    descAr: "بنية تحتية رقمية محمية تضمن سلامة بيانات الشحن الوطني",
    descEn: "Protected digital infrastructure ensuring national freight data integrity",
  },
  {
    icon: Zap,
    titleAr: "كفاءة تشغيلية",
    titleEn: "Operational Efficiency",
    descAr: "أتمتة سير العمل وتقليص وقت المطابقة بين الشاحنين والناقلين",
    descEn: "Automated workflows cutting matching time between shippers and carriers",
  },
  {
    icon: BarChart3,
    titleAr: "بيانات وتحليلات",
    titleEn: "Data & Analytics",
    descAr: "لوحات بيانات حية وتقارير إقليمية لدعم القرار الحكومي",
    descEn: "Live dashboards and regional reports supporting government decisions",
  },
  {
    icon: MapPin,
    titleAr: "تغطية وطنية شاملة",
    titleEn: "Full National Coverage",
    descAr: "ربط ١٢ محافظة سورية في شبكة لوجستية رقمية متكاملة",
    descEn: "Connecting 12 Syrian governorates in one integrated digital network",
  },
  {
    icon: Globe,
    titleAr: "رؤية متعددة الأدوار",
    titleEn: "Multi-Role Visibility",
    descAr: "خمسة أدوار متخصصة تضمن الشفافية لجميع أطراف سلسلة التوريد",
    descEn: "Five specialized roles ensuring supply chain transparency",
  },
  {
    icon: Activity,
    titleAr: "تتبع فوري",
    titleEn: "Real-Time Tracking",
    descAr: "متابعة مستمرة لحركة الشحنات على خرائط تفاعلية حية",
    descEn: "Continuous shipment monitoring on live interactive maps",
  },
]

// ─── System status components ─────────────────────────────────────────────────
const SYS_STATUS = [
  { labelAr: "واجهة المنصة",       labelEn: "Platform UI"      },
  { labelAr: "خوارزمية المطابقة",  labelEn: "Matching Engine"  },
  { labelAr: "نظام التتبع",        labelEn: "Tracking System"  },
  { labelAr: "التقارير والبيانات", labelEn: "Reports & Data"   },
]

export default function Home() {
  const { login } = useAuth()
  const { locale } = useI18n()
  const [loadingRole, setLoadingRole] = useState<UserRole | null>(null)
  const isAr = locale === "ar"

  function handleLogin(role: UserRole) {
    setLoadingRole(role)
    login(role)
  }

  // Bottom hero stats
  const heroStats = [
    { numAr: "٥٦", numEn: "56",   labelAr: "شحنة نشطة",    labelEn: "Shipments" },
    { numAr: "١٥", numEn: "15",   labelAr: "ناقل",           labelEn: "Carriers"  },
    { numAr: "١٢", numEn: "12",   labelAr: "محافظة",         labelEn: "Regions"   },
    { numAr: "٩١٫٧٪", numEn: "91.7%", labelAr: "دقة التسليم", labelEn: "Accuracy" },
  ]

  return (
    <div className="min-h-screen bg-white flex flex-col" dir={isAr ? "rtl" : "ltr"}>

      {/* ── ANNOUNCEMENT BAR ──────────────────────────────────────────────── */}
      <div
        className="w-full py-1.5 px-4 flex items-center justify-center gap-2 shrink-0"
        style={{ background: "oklch(0.20 0.055 168)" }}
      >
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse shrink-0" />
        <span className="text-teal-200 text-[11px] font-medium tracking-wide text-center">
          {isAr
            ? "نسخة تجريبية — للعرض فقط — جميع البيانات وهمية"
            : "Demo Version — For Presentation Only — All Data is Fictitious"}
        </span>
      </div>

      {/* ── NAV ───────────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-[100] bg-white/95 backdrop-blur-md border-b border-zinc-200/80 shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Image
              src="/images/logo.jpg"
              alt="NCMP"
              width={30}
              height={30}
              className="rounded-md shrink-0 ring-1 ring-zinc-200"
            />
            <div className="hidden sm:flex flex-col leading-none gap-0.5">
              <span className="text-[13px] font-bold text-zinc-900 tracking-wide">NCMP</span>
              <span className="text-[9px] text-zinc-400 tracking-widest uppercase font-medium">
                {isAr ? "المنصة الوطنية لإدارة الشحن" : "National Cargo Management Platform"}
              </span>
            </div>
            <span className="text-sm font-bold text-zinc-800 sm:hidden">NCMP</span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="#roles"
              className="hidden md:flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-800 transition-colors font-medium"
            >
              {isAr ? "الوصول للمنصة" : "Platform Access"}
              <ChevronRight className="h-3 w-3" />
            </a>
            <LanguageToggle />
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col">

        {/* ══════════════════════════════════════════════════════════════════
            HERO — Full-screen Syria map (CartoDB dark tiles)
        ════════════════════════════════════════════════════════════════════ */}
        <section
          className="relative overflow-hidden flex flex-col"
          style={{
            height: "100svh",
            minHeight: "680px",
            backgroundColor: "oklch(0.11 0.035 168)",
          }}
        >
          {/* Map fills the entire hero */}
          <div className="absolute inset-0 z-0">
            <HeroMap />
          </div>

          {/* Uniform dark scrim — no bottom fade, no white bleed */}
          <div
            className="absolute inset-0 z-[1] pointer-events-none"
            style={{ background: "rgba(10,20,18,0.72)" }}
          />

          {/* Subtle teal radial glow at center */}
          <div
            className="absolute inset-0 z-[1] pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 60% 50% at 50% 44%, rgba(20,184,166,0.10) 0%, transparent 70%)",
            }}
          />

          {/* Corner decorative accent lines */}
          <div className="absolute top-20 start-8 z-[2] opacity-20 hidden lg:flex flex-col gap-1.5">
            {[52, 36, 20].map((w) => (
              <div key={w} className="h-px bg-teal-400" style={{ width: w }} />
            ))}
          </div>
          <div className="absolute top-20 end-8 z-[2] opacity-20 hidden lg:flex flex-col items-end gap-1.5">
            {[52, 36, 20].map((w) => (
              <div key={w} className="h-px bg-teal-400" style={{ width: w }} />
            ))}
          </div>

          {/* ── Layout wrapper: flex-col so bottom panel stays anchored ── */}
          <div className="relative z-10 flex flex-col h-full">

            {/* Centered hero content */}
            <div className="flex-1 flex flex-col items-center justify-center text-center px-4 py-12 overflow-hidden">
              {/* Logo */}
              <div className="relative mb-5 shrink-0">
                <div
                  className="absolute -inset-4 rounded-3xl opacity-40 pointer-events-none"
                  style={{ background: "radial-gradient(circle, rgba(20,184,166,0.4) 0%, transparent 70%)" }}
                />
                <div className="absolute -inset-2.5 rounded-2xl border border-white/10 bg-white/[0.05]" />
                <Image
                  src="/images/logo.jpg"
                  alt="NCMP"
                  width={96}
                  height={96}
                  className="relative rounded-2xl shadow-2xl ring-1 ring-white/20"
                />
              </div>

              {/* Country tag */}
              <div className="flex items-center gap-3 mb-6 shrink-0">
                <div className="h-px w-10 bg-gradient-to-r from-transparent to-teal-400/60" />
                <div className="flex flex-col items-center">
                  <span className="text-teal-300 text-[10px] font-semibold tracking-[0.22em] uppercase">
                    {isAr ? "الجمهورية العربية السورية" : "Syrian Arab Republic"}
                  </span>
                  <span className="text-white/30 text-[9px] tracking-[0.16em] uppercase font-medium mt-0.5">
                    {isAr ? "وزارة النقل" : "Ministry of Transport"}
                  </span>
                </div>
                <div className="h-px w-10 bg-gradient-to-l from-transparent to-teal-400/60" />
              </div>

              {/* Title */}
              <div className="space-y-1 mb-5 shrink-0">
                <h1 className={`text-[2.6rem] sm:text-6xl lg:text-[4.75rem] font-extrabold text-white leading-[1.08] ${isAr ? "" : "tracking-tight"}`}>
                  {isAr ? "المنصة الوطنية" : "National Cargo"}
                </h1>
                <h1
                  className={`text-[2.6rem] sm:text-6xl lg:text-[4.75rem] font-extrabold leading-[1.08] ${isAr ? "" : "tracking-tight"}`}
                  style={{ color: "oklch(0.80 0.14 172)" }}
                >
                  {isAr ? "لإدارة الشحن" : "Management Platform"}
                </h1>
              </div>

              {/* Subtitle */}
              <p className="text-white/50 text-sm sm:text-[0.9375rem] leading-relaxed max-w-lg mb-7 shrink-0">
                {isAr
                  ? "برنامج رقمي متكامل يربط الشاحنين والناقلين والجهات الحكومية في منظومة لوجستية وطنية واحدة"
                  : "An integrated digital platform connecting shippers, carriers, and government agencies in one unified national logistics system"}
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
                <a href="#roles">
                  <Button
                    size="lg"
                    className="gap-2 font-semibold text-sm px-7 text-white"
                    style={{ backgroundColor: "#0d9488", borderColor: "#0d9488" }}
                  >
                    {isAr ? "اختر دورك" : "Choose Your Role"}
                    {isAr ? <ArrowLeft className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                  </Button>
                </a>
                <a href="#workflow">
                  <Button
                    size="lg"
                    variant="outline"
                    className="gap-2 font-medium text-sm px-7 border-white/20 text-white/75 hover:text-white hover:border-white/40 bg-transparent"
                  >
                    {isAr ? "كيف تعمل المنصة؟" : "How Does It Work?"}
                  </Button>
                </a>
              </div>
            </div>{/* end centered content */}

            {/* Bottom floating panel — anchored at section foot */}
            <div className="shrink-0 px-3 sm:px-6 pb-4 pt-2">
              <div className="max-w-4xl mx-auto space-y-2">

                {/* Live ticker */}
                <div className="overflow-hidden rounded-lg bg-black/45 backdrop-blur-sm border border-white/10 px-4 py-2 flex items-center gap-2">
                  <style>{`
                    @keyframes ncmp-ticker {
                      from { transform: translateX(0); }
                      to   { transform: translateX(-50%); }
                    }
                    .ncmp-ticker-track {
                      display: flex;
                      animation: ncmp-ticker 36s linear infinite;
                      width: max-content;
                    }
                    .ncmp-ticker-track:hover { animation-play-state: paused; }
                  `}</style>
                  <span className="text-teal-400 text-[10px] font-bold tracking-widest uppercase font-mono shrink-0">
                    {isAr ? "مباشر" : "LIVE"}
                  </span>
                  <div className="w-px h-3 bg-white/15 shrink-0 mx-1" />
                  <div className="overflow-hidden flex-1" dir="ltr">
                    <div className="ncmp-ticker-track">
                      {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
                        <div key={`${item.id}-${idx}`} className="flex items-center gap-2 pe-8 shrink-0">
                          <span className="font-mono text-[9px] text-white/30">{item.id}</span>
                          <span className="text-white/60 text-[10px]">{isAr ? item.ar : item.en}</span>
                          <span
                            className="text-[9px] font-semibold px-1.5 py-0.5 rounded font-mono"
                            style={{ color: item.color, backgroundColor: `${item.color}15` }}
                          >
                            {isAr ? item.statusAr : item.statusEn}
                          </span>
                          <span className="text-white/15 text-xs">·</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>{/* end ticker */}

                {/* Stats + CTA panel */}
                <div className="bg-black/50 backdrop-blur-md border border-white/12 rounded-xl p-4 sm:p-5">
                  <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
                    <div className="grid grid-cols-4 gap-0 flex-1 w-full sm:w-auto">
                      {heroStats.map((stat, i) => (
                        <div
                          key={stat.labelEn}
                          className={[
                            "flex flex-col items-center justify-center gap-0.5 py-1",
                            i < heroStats.length - 1 ? "border-e border-white/10" : "",
                          ].join(" ")}
                        >
                          <span className="font-mono text-xl sm:text-2xl font-bold text-white tabular-nums leading-none">
                            {isAr ? stat.numAr : stat.numEn}
                          </span>
                          <span className="text-[9px] sm:text-[10px] text-white/40 font-medium leading-none mt-0.5">
                            {isAr ? stat.labelAr : stat.labelEn}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="hidden sm:block w-px h-10 bg-white/10 shrink-0" />
                    <div className="sm:hidden w-full h-px bg-white/10" />
                    <a href="#roles" className="shrink-0 w-full sm:w-auto">
                      <Button
                        size="sm"
                        className="w-full sm:w-auto gap-2 font-semibold text-white px-6"
                        style={{ backgroundColor: "#0d9488", borderColor: "#0d9488" }}
                      >
                        {isAr ? "الدخول إلى المنصة" : "Enter Platform"}
                        {isAr ? <ArrowLeft className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5" />}
                      </Button>
                    </a>
                  </div>
                </div>{/* end stats panel */}

              </div>
            </div>{/* end bottom panel */}

          </div>{/* end layout wrapper */}
        </section>

        {/* ── STATS STRIP ─────────────────────────────────────────────────── */}
        <section className="bg-white py-12 px-4 border-b border-zinc-100">
          <div className="max-w-5xl mx-auto space-y-2">
            <p className="text-center text-[10px] font-semibold tracking-[0.3em] uppercase text-zinc-400 mb-6 font-mono">
              {isAr ? "الريادة في اللوجستيات السورية — مُثبَّتة بالأرقام" : "Syria Logistics Leadership — Proven in Numbers"}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-x divide-x-reverse divide-zinc-100">
              {STATS.map((stat) => {
                const Icon = stat.icon
                return (
                  <div
                    key={stat.num}
                    className="flex flex-col items-center justify-center gap-2.5 py-7 px-4 text-center group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center group-hover:bg-teal-100 transition-colors">
                      <Icon className="h-5 w-5 text-teal-600" />
                    </div>
                    <div className="space-y-0.5">
                      <span className="block font-mono text-[1.75rem] font-bold text-zinc-900 tabular-nums leading-none">
                        {stat.num}
                      </span>
                      <span className="block text-[10px] text-zinc-400 font-medium tracking-wide uppercase leading-snug">
                        {isAr ? stat.labelAr : stat.labelEn}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ── VISION STATEMENT ────────────────────────────────────────────── */}
        <section
          className="relative overflow-hidden py-24 px-4"
          style={{
            background:
              "linear-gradient(155deg, oklch(0.14 0.05 168) 0%, oklch(0.10 0.025 225) 100%)",
          }}
        >
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "radial-gradient(circle, rgba(255,255,255,0.6) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-10 text-center">
            <div className="flex items-center gap-3">
              <div className="h-px w-10 bg-teal-400/40" />
              <span className="text-teal-400 text-[10px] tracking-[0.3em] uppercase font-semibold font-mono">
                {isAr ? "رؤية المنصة" : "Platform Vision"}
              </span>
              <div className="h-px w-10 bg-teal-400/40" />
            </div>

            <blockquote className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-snug tracking-tight">
              {isAr
                ? "\"لوجستيات سوريا الرقمية — اليوم\""
                : "\"Syria's Digital Logistics Infrastructure — Today\""}
            </blockquote>

            <p className="text-white/50 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              {isAr
                ? "نحو منظومة نقل شفافة وفعّالة تضمن وصول البضائع في الوقت المحدد وتدعم قرار صانع السياسات الوطنية"
                : "Toward a transparent and efficient transport system ensuring timely cargo delivery and supporting national policymakers' decisions"}
            </p>

            <div className="grid grid-cols-3 gap-0 w-full max-w-lg">
              {[
                { ar: "شفافية", en: "Transparency" },
                { ar: "كفاءة",  en: "Efficiency"   },
                { ar: "رقابة",  en: "Oversight"     },
              ].map((p, i) => (
                <div
                  key={p.en}
                  className={["flex flex-col items-center gap-1 py-5 px-2", i < 2 ? "border-e border-white/10" : ""].join(" ")}
                >
                  <span className="text-xl sm:text-2xl font-bold text-white">{isAr ? p.ar : p.en}</span>
                  <span className="text-[10px] text-white/30 tracking-widest uppercase">{isAr ? p.en : p.ar}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PLATFORM WORKFLOW ───────────────────────────────────────────── */}
        <section id="workflow" className="bg-zinc-50 border-b border-zinc-100 py-20 px-4">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-3">
              <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-teal-600 font-mono">
                {isAr ? "كيف تعمل المنصة" : "How The Platform Works"}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900">
                {isAr ? "أربع خطوات — منظومة كاملة" : "Four Steps — A Complete System"}
              </h2>
              <p className="text-zinc-500 text-sm max-w-lg mx-auto leading-relaxed">
                {isAr
                  ? "من إنشاء الشحنة إلى الرقابة الحكومية — رحلة رقمية متكاملة"
                  : "From shipment creation to government oversight — a fully digital end-to-end journey"}
              </p>
            </div>

            <div className="relative">
              <div className="absolute top-9 inset-x-[12%] h-px bg-zinc-200 hidden lg:block" aria-hidden />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {WORKFLOW.map((step, index) => {
                  const Icon = step.icon
                  return (
                    <div key={step.step} className="flex flex-col items-center text-center gap-4">
                      <div className="relative z-10">
                        <div
                          className={["w-[4.5rem] h-[4.5rem] rounded-2xl flex items-center justify-center", step.bg].join(" ")}
                          style={{ boxShadow: `0 0 0 4px white, 0 2px 12px rgba(0,0,0,0.07)` }}
                        >
                          <Icon className={["h-6 w-6", step.textColor].join(" ")} />
                        </div>
                        <div
                          className="absolute -top-2 -end-2 w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold text-white font-mono"
                          style={{ backgroundColor: step.color }}
                        >
                          {index + 1}
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <div className="text-[10px] font-mono font-semibold tracking-widest uppercase" style={{ color: step.color }}>
                          {isAr ? `الخطوة ${step.step}` : `STEP ${step.step}`}
                        </div>
                        <h3 className="text-sm font-bold text-zinc-900 leading-snug">
                          {isAr ? step.titleAr : step.titleEn}
                        </h3>
                        <p className="text-xs text-zinc-500 leading-relaxed">
                          {isAr ? step.descAr : step.descEn}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ── CAPABILITIES ────────────────────────────────────────────────── */}
        <section className="bg-white py-20 px-4 border-b border-zinc-100">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="text-center space-y-3">
              <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-teal-600 font-mono">
                {isAr ? "لماذا NCMP" : "Why NCMP"}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900">
                {isAr ? "منظومة لوجستية وطنية متكاملة" : "A Complete National Logistics System"}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {CAPABILITIES.map((cap, i) => {
                const Icon = cap.icon
                return (
                  <div
                    key={cap.titleEn}
                    className="relative bg-white rounded-xl p-6 border border-zinc-100 flex flex-col gap-4 hover:border-teal-200 hover:shadow-md transition-all duration-200 overflow-hidden group"
                  >
                    <span className="absolute bottom-3 end-4 font-mono text-5xl font-bold text-zinc-50 select-none group-hover:text-zinc-100 transition-colors">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="w-11 h-11 rounded-xl bg-teal-50 flex items-center justify-center shrink-0">
                      <Icon className="h-5 w-5 text-teal-600" />
                    </div>
                    <div className="space-y-1.5 relative">
                      <h3 className="font-semibold text-zinc-900 text-sm">{isAr ? cap.titleAr : cap.titleEn}</h3>
                      <p className="text-xs text-zinc-500 leading-relaxed">{isAr ? cap.descAr : cap.descEn}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ── ROLE CARDS ──────────────────────────────────────────────────── */}
        <section id="roles" className="bg-zinc-50 border-b border-zinc-100 py-20 px-4">
          <div className="max-w-6xl mx-auto space-y-12">
            <div className="text-center space-y-3">
              <p className="text-[10px] font-semibold tracking-[0.3em] uppercase text-teal-600 font-mono">
                {isAr ? "الوصول إلى المنصة" : "Platform Access"}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900">
                {isAr ? "اختر دورك للدخول إلى المنصة" : "Choose Your Role to Enter the Platform"}
              </h2>
              <p className="text-zinc-500 text-sm max-w-lg mx-auto leading-relaxed">
                {isAr
                  ? "كل دور يتيح وصولاً مخصصاً إلى الأدوات والبيانات المناسبة لمهامك التشغيلية"
                  : "Each role provides tailored access to the tools and data relevant to your operational responsibilities"}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
              {ROLES.map((item) => {
                const Icon = item.icon
                const isLoading = loadingRole === item.role
                const Arrow = isAr ? ArrowLeft : ArrowRight

                return (
                  <div
                    key={item.role}
                    className="group relative flex flex-col bg-white rounded-2xl overflow-hidden transition-all duration-300 cursor-default"
                    style={{ border: `1px solid ${item.accentBorder}` }}
                    onMouseEnter={(e) => {
                      ;(e.currentTarget as HTMLDivElement).style.boxShadow = item.hoverShadow
                      ;(e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)"
                    }}
                    onMouseLeave={(e) => {
                      ;(e.currentTarget as HTMLDivElement).style.boxShadow = ""
                      ;(e.currentTarget as HTMLDivElement).style.transform = ""
                    }}
                  >
                    {/* Top accent gradient bar */}
                    <div
                      className="h-[3px] w-full shrink-0"
                      style={{
                        background: `linear-gradient(to right, ${item.accentColor}, ${item.accentColor}88)`,
                      }}
                    />

                    {/* Card background tint */}
                    <div
                      className="absolute inset-0 top-[3px] pointer-events-none"
                      style={{ background: item.accentLight }}
                    />

                    {/* Corner dot pattern */}
                    <div
                      className="absolute bottom-0 end-0 w-28 h-28 opacity-25 pointer-events-none"
                      style={{
                        backgroundImage:
                          "radial-gradient(circle, rgba(0,0,0,0.12) 1px, transparent 1px)",
                        backgroundSize: "9px 9px",
                      }}
                    />

                    <div className="relative flex flex-col flex-1 p-6 gap-5 z-10">
                      {/* Role badge + icon row */}
                      <div className="flex items-start justify-between">
                        <div className="flex flex-col gap-1.5">
                          <span
                            className="font-mono text-[9px] font-bold tracking-[0.22em] uppercase px-1.5 py-0.5 rounded w-fit"
                            style={{
                              backgroundColor: `${item.accentColor}15`,
                              color: item.accentColor,
                            }}
                          >
                            {item.code} · {item.number}
                          </span>
                          <span className="font-mono text-[2.75rem] font-bold leading-none select-none text-zinc-100 group-hover:text-zinc-200 transition-colors">
                            {item.number}
                          </span>
                        </div>
                        <div
                          className={["w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 shadow-sm", item.iconBg].join(" ")}
                        >
                          <Icon className={["h-7 w-7", item.iconColor].join(" ")} />
                        </div>
                      </div>

                      {/* Title */}
                      <div className="space-y-0.5">
                        <h3 className="text-xl font-bold text-zinc-900 leading-tight">
                          {isAr ? item.titleAr : item.titleEn}
                        </h3>
                        <p className="text-xs font-medium text-zinc-400">
                          {isAr ? item.titleEn : item.titleAr}
                        </p>
                      </div>

                      <Separator className="opacity-40" />

                      {/* Description */}
                      <p className="text-sm text-zinc-500 leading-relaxed">
                        {isAr ? item.descAr : item.descEn}
                      </p>

                      {/* Feature list */}
                      <ul className="space-y-2.5 flex-1">
                        {(isAr ? item.featuresAr : item.featuresEn).map((f) => (
                          <li key={f} className="flex items-center gap-2.5 text-xs text-zinc-600">
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" style={{ color: item.accentColor }} />
                            {f}
                          </li>
                        ))}
                      </ul>

                      {/* Key stat chip */}
                      <div
                        className="flex items-center gap-2 px-3 py-2 rounded-lg"
                        style={{
                          backgroundColor: `${item.accentColor}0d`,
                          border: `1px solid ${item.accentColor}20`,
                        }}
                      >
                        <Radio className="h-3 w-3 shrink-0" style={{ color: item.accentColor }} />
                        <span className="font-mono text-xs font-bold" style={{ color: item.accentColor }}>
                          {isAr ? item.statNumAr : item.statNumEn}
                        </span>
                        <span className="text-[10px] text-zinc-500">
                          {isAr ? item.statLabelAr : item.statLabelEn}
                        </span>
                      </div>

                      {/* Demo credentials */}
                      <div
                        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md"
                        style={{ backgroundColor: "rgba(0,0,0,0.03)" }}
                      >
                        <Lock className="h-3 w-3 text-zinc-300 shrink-0" />
                        <span className="font-mono text-[10px] text-zinc-400 truncate leading-none">
                          {item.demoUser}
                        </span>
                      </div>

                      {/* CTA */}
                      <Button
                        className="w-full gap-2 font-semibold h-10 text-sm text-white transition-all duration-200"
                        style={
                          loadingRole === null
                            ? {
                                backgroundColor: item.accentColor,
                                borderColor: item.accentColor,
                                boxShadow: `0 2px 8px ${item.accentColor}40`,
                              }
                            : {}
                        }
                        onClick={() => handleLogin(item.role)}
                        disabled={loadingRole !== null}
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            {isAr ? "جارٍ الدخول..." : "Entering..."}
                          </>
                        ) : (
                          <>
                            {isAr ? "الدخول إلى المنصة" : "Enter Platform"}
                            <Arrow className="h-3.5 w-3.5" />
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ── SYSTEM STATUS ───────────────────────────────────────────────── */}
        <section className="bg-white border-b border-zinc-100 py-8 px-4">
          <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="text-sm font-semibold text-zinc-800">
                {isAr ? "حالة الأنظمة" : "System Status"}
              </span>
              <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200 text-[10px] font-semibold">
                {isAr ? "جميع الأنظمة تعمل" : "All Systems Operational"}
              </Badge>
            </div>
            <div className="flex items-center gap-5 flex-wrap justify-center">
              {SYS_STATUS.map((s) => (
                <div key={s.labelEn} className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                  <span className="text-xs text-zinc-500">{isAr ? s.labelAr : s.labelEn}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TRUST STRIP ─────────────────────────────────────────────────── */}
        <section className="bg-zinc-50 border-b border-zinc-100 py-12 px-4">
          <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {[
              {
                icon: Shield,
                titleAr: "منصة حكومية رسمية",
                titleEn: "Official Government Platform",
                subAr: "معتمدة من وزارة النقل السورية",
                subEn: "Endorsed by the Syrian Ministry of Transport",
              },
              {
                icon: Lock,
                titleAr: "بيانات آمنة ومشفّرة",
                titleEn: "Secure & Encrypted Data",
                subAr: "جميع بيانات الشحن محمية ومخصصة لكل دور",
                subEn: "All freight data is protected and role-scoped",
              },
              {
                icon: Activity,
                titleAr: "مراقبة على مدار الساعة",
                titleEn: "24 / 7 Monitoring",
                subAr: "برج التحكم يعمل بشكل مستمر دون توقف",
                subEn: "Control tower operates continuously without interruption",
              },
            ].map((item) => {
              const Icon = item.icon
              return (
                <div key={item.titleEn} className="flex flex-col items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-white border border-zinc-200 flex items-center justify-center shadow-sm">
                    <Icon className="h-5 w-5 text-teal-600" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-zinc-800">{isAr ? item.titleAr : item.titleEn}</p>
                    <p className="text-xs text-zinc-400 leading-snug max-w-[200px] mx-auto">
                      {isAr ? item.subAr : item.subEn}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      </main>

      {/* ── FOOTER ──────────────────────────────────────────────────────────── */}
      <footer
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(155deg, oklch(0.14 0.05 168) 0%, oklch(0.10 0.025 225) 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div className="relative max-w-5xl mx-auto px-4 py-14 flex flex-col items-center gap-7">
          <div className="flex items-center gap-3.5">
            <Image
              src="/images/logo.jpg"
              alt="NCMP"
              width={44}
              height={44}
              className="rounded-xl opacity-90 ring-1 ring-white/15"
            />
            <div className={isAr ? "text-right" : "text-left"}>
              <p className="text-white/90 text-sm font-bold leading-tight tracking-wide">
                {isAr ? "المنصة الوطنية لإدارة الشحن" : "National Cargo Management Platform"}
              </p>
              <p className="text-white/35 text-xs mt-0.5">
                {isAr
                  ? "وزارة النقل — الجمهورية العربية السورية"
                  : "Ministry of Transport — Syrian Arab Republic"}
              </p>
            </div>
          </div>

          <div className="h-px w-20 bg-white/10" />

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Badge variant="outline" className="text-[10px] border-white/15 text-white/35 bg-white/5 font-mono">
              {isAr ? "نسخة تجريبية 1.0" : "Demo v1.0"}
            </Badge>
            <span className="text-white/15 text-xs">·</span>
            <span className="text-white/35 text-xs font-mono">2026</span>
            <span className="text-white/15 text-xs">·</span>
            <span className="text-white/35 text-xs">NCMP-SY-001</span>
          </div>

          <p className="text-white/25 text-[11px] text-center leading-relaxed max-w-md">
            {isAr
              ? "هذه نسخة تجريبية للعرض فقط. جميع البيانات والمستخدمون وهميون ولا يعكسون بيانات حقيقية. هذا المشروع غير مرتبط بأي جهة حكومية حقيقية."
              : "This is a demo version for presentation purposes only. All data and users are fictitious. This project is not affiliated with any real government entity."}
          </p>
        </div>
      </footer>
    </div>
  )
}
