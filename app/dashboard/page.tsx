import { DashboardLayout } from "@/components/dashboard-layout"
import { StatsCard } from "@/components/stats-card"
import { RecentActivity } from "@/components/recent-activity"
import { DeliveryChart } from "@/components/delivery-chart"
import { StockLevelChart } from "@/components/stock-level-chart"
import { Package, Truck, AlertTriangle, TrendingUp } from "lucide-react"

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="animate-slide-up">
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-fade-in">
            Tableau de Bord
          </h1>
          <p className="text-muted-foreground">Vue d&apos;ensemble de vos opérations logistiques et métriques clés</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4" style={{ animationDelay: "0.1s" }}>
          <StatsCard title="Produits Totaux" value="2,847" change="+12.5% du mois dernier" trend="up" icon={Package} />
          <StatsCard title="Livraisons Actives" value="156" change="+8.2% du mois dernier" trend="up" icon={Truck} />
          <StatsCard
            title="Alertes Stock Bas"
            value="23"
            change="-3.1% du mois dernier"
            trend="down"
            icon={AlertTriangle}
          />
          <StatsCard
            title="Taux de Livraison"
            value="94.8%"
            change="+2.4% du mois dernier"
            trend="up"
            icon={TrendingUp}
          />
        </div>

        <div className="grid gap-4 lg:grid-cols-7 animate-slide-up" style={{ animationDelay: "0.2s" }}>
          <div className="lg:col-span-4">
            <DeliveryChart />
          </div>
          <div className="lg:col-span-3">
            <StockLevelChart />
          </div>
        </div>

        <div className="animate-slide-up" style={{ animationDelay: "0.3s" }}>
          <RecentActivity />
        </div>
      </div>
    </DashboardLayout>
  )
}
