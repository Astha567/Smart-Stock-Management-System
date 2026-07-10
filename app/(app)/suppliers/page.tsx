import { Users, Star, Clock, TruckIcon } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { StatCard } from '@/components/stat-card'
import { SupplierView } from '@/components/suppliers/supplier-view'
import { Button } from '@/components/ui/button'
import { suppliers } from '@/lib/data'

export default function SuppliersPage() {
  const active = suppliers.filter((s) => s.status === 'active').length
  const avgRating =
    suppliers.reduce((s, sup) => s + sup.rating, 0) / suppliers.length
  const avgOnTime =
    suppliers.reduce((s, sup) => s + sup.onTimeRate, 0) / suppliers.length
  const avgLead =
    suppliers.reduce((s, sup) => s + sup.leadTimeDays, 0) / suppliers.length

  return (
    <>
      <PageHeader
        title="Suppliers"
        description="Manage vendor relationships, delivery performance, and sourcing."
        actions={<Button size="sm">Add supplier</Button>}
      />
      <div className="flex flex-col gap-6 p-4 md:p-6">
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Active suppliers"
            value={`${active} / ${suppliers.length}`}
            icon={Users}
            hint="currently sourcing"
          />
          <StatCard
            label="Avg. rating"
            value={avgRating.toFixed(1)}
            icon={Star}
            hint="across all vendors"
          />
          <StatCard
            label="Avg. on-time rate"
            value={`${Math.round(avgOnTime)}%`}
            icon={Clock}
            hint="delivery reliability"
          />
          <StatCard
            label="Avg. lead time"
            value={`${avgLead.toFixed(1)}d`}
            icon={TruckIcon}
            hint="order to delivery"
          />
        </section>

        <SupplierView />
      </div>
    </>
  )
}
