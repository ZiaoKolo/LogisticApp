import { DashboardLayout } from "@/components/dashboard-layout"
import { AiRecommendations } from "@/components/ai-recommendations"
import { AiAlerts } from "@/components/ai-alerts"

export default function AiRecommendationsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Recommandations & Alertes IA</h1>
          <p className="text-muted-foreground">
            Optimisez vos opérations avec les recommandations intelligentes et les alertes en temps réel
          </p>
        </div>

        <AiAlerts />

        <AiRecommendations />
      </div>
    </DashboardLayout>
  )
}
