import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface StatsCardProps {
  title: string
  value: string
  change: string
  trend: "up" | "down"
  icon: LucideIcon
}

export function StatsCard({ title, value, change, trend, icon: Icon }: StatsCardProps) {
  return (
    <Card className="hover-lift animate-slide-up transition-all duration-300 border-border/50 hover:border-primary/50 hover:shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <div
          className={cn(
            "h-10 w-10 rounded-xl flex items-center justify-center transition-all duration-300",
            trend === "up" ? "bg-green-500/10 text-green-600" : "bg-blue-500/10 text-blue-600",
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">
          {value}
        </div>
        <p
          className={cn(
            "text-xs mt-2 font-medium flex items-center gap-1",
            trend === "up" ? "text-green-600" : "text-red-600",
          )}
        >
          <span>{trend === "up" ? "↗" : "↘"}</span>
          {change}
        </p>
      </CardContent>
    </Card>
  )
}
