import { DashboardLayout } from "@/components/dashboard-layout"
import { StockTable } from "@/components/stock-table"
import { StockHeader } from "@/components/stock-header"

export default function StockPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <StockHeader />
        <StockTable />
      </div>
    </DashboardLayout>
  )
}
