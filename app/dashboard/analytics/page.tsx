import { DashboardLayout } from "@/components/dashboard-layout"
import { AnalyticsOverview } from "@/components/analytics-overview"
import { CategoryDistribution } from "@/components/category-distribution"
import { DeliveryChart } from "@/components/delivery-chart"
import { ExportButtons } from "@/components/export-buttons"

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Analyses & Rapports</h1>
            <p className="text-muted-foreground">Insights complets et export de données</p>
          </div>
          <ExportButtons />
        </div>

        <AnalyticsOverview />

        <div className="grid gap-6 lg:grid-cols-2">
          <DeliveryChart />
          <CategoryDistribution />
        </div>
      </div>
    </DashboardLayout>
  )
}
