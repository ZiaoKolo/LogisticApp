import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Package, Truck, DollarSign, AlertTriangle } from "lucide-react"

const metrics = [
  {
    title: "Revenu Total",
    value: "142 360 000 XAF",
    change: "+18.2%",
    trend: "up",
    icon: DollarSign,
    color: "text-green-600 bg-green-500/10",
  },
  {
    title: "Produits Livrés",
    value: "12 847",
    change: "+12.5%",
    trend: "up",
    icon: Package,
    color: "text-blue-600 bg-blue-500/10",
  },
  {
    title: "Routes Actives",
    value: "45",
    change: "+8.2%",
    trend: "up",
    icon: Truck,
    color: "text-purple-600 bg-purple-500/10",
  },
  {
    title: "Alertes Critiques",
    value: "23",
    change: "-3.1%",
    trend: "down",
    icon: AlertTriangle,
    color: "text-yellow-600 bg-yellow-500/10",
  },
]

export function AnalyticsOverview() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric) => (
        <Card key={metric.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{metric.title}</CardTitle>
            <div className={`h-8 w-8 rounded-lg flex items-center justify-center ${metric.color}`}>
              <metric.icon className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metric.value}</div>
            <div className="flex items-center gap-1 mt-2">
              {metric.trend === "up" ? (
                <TrendingUp className="h-4 w-4 text-green-600" />
              ) : (
                <TrendingDown className="h-4 w-4 text-green-600" />
              )}
              <span className="text-sm text-green-600 font-medium">{metric.change}</span>
              <span className="text-sm text-muted-foreground">par rapport au mois dernier</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
