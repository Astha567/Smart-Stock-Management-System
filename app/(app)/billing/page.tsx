import { DollarSign, FileText, Clock, AlertCircle } from 'lucide-react'
import { PageHeader } from '@/components/page-header'
import { StatCard } from '@/components/stat-card'
import { BillingView } from '@/components/billing/billing-view'
import { invoices, invoiceTotal, formatCurrency } from '@/lib/data'

export default function BillingPage() {
  const paid = invoices.filter((i) => i.status === 'paid')
  const pending = invoices.filter((i) => i.status === 'pending')
  const overdue = invoices.filter((i) => i.status === 'overdue')

  const collected = paid.reduce((s, i) => s + invoiceTotal(i), 0)
  const pendingTotal = pending.reduce((s, i) => s + invoiceTotal(i), 0)
  const overdueTotal = overdue.reduce((s, i) => s + invoiceTotal(i), 0)

  return (
    <>
      <PageHeader
        title="Billing"
        description="Create invoices, track payments, and manage outstanding balances."
      />
      <div className="flex flex-col gap-6 p-4 md:p-6">
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Collected"
            value={formatCurrency(collected)}
            icon={DollarSign}
            hint={`${paid.length} paid invoices`}
          />
          <StatCard
            label="Pending"
            value={formatCurrency(pendingTotal)}
            icon={Clock}
            hint={`${pending.length} awaiting payment`}
          />
          <StatCard
            label="Overdue"
            value={formatCurrency(overdueTotal)}
            icon={AlertCircle}
            hint={`${overdue.length} past due`}
          />
          <StatCard
            label="Total invoices"
            value={String(invoices.length)}
            icon={FileText}
            hint="this period"
          />
        </section>

        <BillingView />
      </div>
    </>
  )
}
