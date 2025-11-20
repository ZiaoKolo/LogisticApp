import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Truck, Package, Clock, CheckCircle } from "lucide-react"

const stats = [
  {
    title: "En Transit",
    value: "45",
    icon: Truck,
    color: "text-blue-600 bg-blue-500/10",
  },
  {
    title: "Planifiées",
    value: "28",
    icon: Clock,
    color: "text-yellow-600 bg-yellow-500/10",
  },
  {
    title: "Livrées Aujourd'hui",
    value: "83",
    icon: CheckCircle,
    color: "text-green-600 bg-green-500/10",
  },
  {
    title: "Total Actives",
    value: "156",
    icon: Package,
    color: "text-primary bg-primary/10",
  },
]

export function DeliveryStats() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            <div className={`h-8 w-8 rounded-lg flex items-center justify-center ${stat.color}`}>
              <stat.icon className="h-4 w-4" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stat.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
