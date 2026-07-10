import { DollarSign, Package, TrendingUp, AlertTriangle } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { StatCard } from '@/components/stat-card'
import { AiInsights } from '@/components/ai-insights'
import { StockAlerts } from '@/components/stock-alerts'
import { SalesTrendChart } from '@/components/dashboard/sales-trend-chart'
import { CategoryChart } from '@/components/dashboard/category-chart'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { getKpis, salesTrend, categoryBreakdown } from '@/lib/insights'
import { formatCurrency } from '@/lib/data'

export default function DashboardPage() {
  const kpis = getKpis()
  const trend = salesTrend()
  const categories = categoryBreakdown()

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="Real-time overview of your inventory, sales, and AI-driven recommendations."
        actions={
          <Button variant="outline" size="sm">
            Export report
          </Button>
        }
      />

      <div className="flex flex-col gap-6 p-4 md:p-6">
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Revenue (paid)"
            value={formatCurrency(kpis.totalRevenue)}
            icon={DollarSign}
            delta={12.4}
            hint="vs last week"
          />
          <StatCard
            label="Units sold"
            value={kpis.totalUnitsSold.toLocaleString()}
            icon={TrendingUp}
            delta={8.1}
            hint="vs last week"
          />
          <StatCard
            label="Inventory value"
            value={formatCurrency(kpis.inventoryValue)}
            icon={Package}
            hint={`${kpis.activeSkus} active SKUs`}
          />
          <StatCard
            label="Low stock items"
            value={String(kpis.lowStockCount)}
            icon={AlertTriangle}
            delta={-3}
            hint="need reorder"
          />
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <CardTitle>Sales & Demand Forecast</CardTitle>
                  <CardDescription>
                    Daily units sold with a 5-day AI projection
                  </CardDescription>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <span className="flex items-center gap-1.5">
                    <span className="size-2.5 rounded-full bg-chart-1" />
                    Actual
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="size-2.5 rounded-full bg-chart-3" />
                    Forecast
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <SalesTrendChart data={trend} />
            </CardContent>
          </Card>

          <AiInsights />
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <CardTitle>Revenue by Category</CardTitle>
                  <CardDescription>
                    Where your sales are coming from
                  </CardDescription>
                </div>
                <Badge variant="secondary">This period</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <CategoryChart data={categories} />
            </CardContent>
          </Card>

          <StockAlerts />
        </section>
      </div>
    </>
  )
}
