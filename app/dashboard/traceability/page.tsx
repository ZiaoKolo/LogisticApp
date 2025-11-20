import { DashboardLayout } from "@/components/dashboard-layout"
import { TraceabilitySearch } from "@/components/traceability-search"
import { ProductJourney } from "@/components/product-journey"

export default function TraceabilityPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Traçabilité des Produits</h1>
          <p className="text-muted-foreground">
            Suivi complet de l'historique et des mouvements avec intégration QR/RFID
          </p>
        </div>

        <TraceabilitySearch />
        <ProductJourney />
      </div>
    </DashboardLayout>
  )
}
