import Link from "next/link"
import { Button } from "@/components/ui/button"
import { FileSearch } from "lucide-react"

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background p-6 text-center">
      <div className="rounded-full bg-muted p-5">
        <FileSearch className="h-10 w-10 text-muted-foreground" />
      </div>
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">404</h1>
        <p className="text-lg font-medium text-foreground">الصفحة غير موجودة</p>
        <p className="text-sm text-muted-foreground">Page not found</p>
      </div>
      <Button asChild>
        <Link href="/">العودة إلى الرئيسية / Return Home</Link>
      </Button>
    </div>
  )
}
