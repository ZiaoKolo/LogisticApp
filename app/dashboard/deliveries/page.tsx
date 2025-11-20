import { DashboardLayout } from "@/components/dashboard-layout"
import { DeliveryStats } from "@/components/delivery-stats"
import { DeliveryList } from "@/components/delivery-list"
import { DeliveryMap } from "@/components/delivery-map"

export default function DeliveriesPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Suivi des Livraisons</h1>
          <p className="text-muted-foreground">Suivi GPS en temps réel et gestion du statut des livraisons</p>
        </div>

        <DeliveryStats />

        <div className="grid gap-6 lg:grid-cols-2">
          <DeliveryMap />
          <DeliveryList />
        </div>
      </div>
    </DashboardLayout>
  )
}
