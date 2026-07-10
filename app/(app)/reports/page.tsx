import { DollarSign, ShoppingCart, Percent, Package } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { StatCard } from '@/components/stat-card'
import { ReportsView } from '@/components/reports/reports-view'
import { Button } from '@/components/ui/button'
import { getKpis } from '@/lib/insights'
import { formatCurrency } from '@/lib/data'

export default function ReportsPage() {
  const kpis = getKpis()

  return (
    <>
      <PageHeader
        title="Sales Reports"
        description="Analyze performance and forecast demand with data-driven insights."
        actions={
          <Button size="sm" variant="outline">
            Export CSV
          </Button>
        }
      />
      <div className="flex flex-col gap-6 p-4 md:p-6">
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Revenue (paid)"
            value={formatCurrency(kpis.totalRevenue)}
            icon={DollarSign}
            hint="collected this period"
          />
          <StatCard
            label="Units sold"
            value={kpis.totalUnitsSold.toLocaleString()}
            icon={ShoppingCart}
            hint="across all invoices"
          />
          <StatCard
            label="Gross margin"
            value={`${kpis.grossMargin}%`}
            icon={Percent}
            hint="revenue minus cost"
          />
          <StatCard
            label="Active SKUs"
            value={String(kpis.activeSkus)}
            icon={Package}
            hint="products tracked"
          />
        </section>

        <ReportsView />
      </div>
    </>
  )
}
