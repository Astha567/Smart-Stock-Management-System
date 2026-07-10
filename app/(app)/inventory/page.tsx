import { Boxes, AlertTriangle, PackageX, Layers } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { StatCard } from '@/components/stat-card'
import { InventoryView } from '@/components/inventory/inventory-view'
import { Button } from '@/components/ui/button'
import { allInsights } from '@/lib/insights'
import { products, formatCurrency } from '@/lib/data'

export default function InventoryPage() {
  const insights = allInsights()
  const critical = insights.filter((i) => i.stockLevel === 'critical').length
  const low = insights.filter((i) => i.stockLevel === 'low').length
  const overstocked = insights.filter(
    (i) => i.stockLevel === 'overstocked',
  ).length
  const totalUnits = products.reduce((s, p) => s + p.stock, 0)
  const inventoryValue = products.reduce(
    (s, p) => s + p.stock * p.costPrice,
    0,
  )

  return (
    <>
      <PageHeader
        title="Inventory"
        description="Track stock levels, monitor demand, and act on AI reorder suggestions."
        actions={<Button size="sm">Add product</Button>}
      />
      <div className="flex flex-col gap-6 p-4 md:p-6">
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Total units in stock"
            value={totalUnits.toLocaleString()}
            icon={Layers}
            hint={formatCurrency(inventoryValue)}
          />
          <StatCard
            label="Critical items"
            value={String(critical)}
            icon={PackageX}
            hint="reorder immediately"
          />
          <StatCard
            label="Low stock"
            value={String(low)}
            icon={AlertTriangle}
            hint="below reorder point"
          />
          <StatCard
            label="Overstocked"
            value={String(overstocked)}
            icon={Boxes}
            hint="excess capital"
          />
        </section>

        <InventoryView />
      </div>
    </>
  )
}
