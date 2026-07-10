'use client'

import { useMemo, useState } from 'react'
import { Plus, Eye, Trash2, ReceiptText } from 'lucide-react'
import { toast } from 'sonner'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  invoices as initialInvoices,
  products,
  invoiceTotal,
  formatCurrency,
  type Invoice,
} from '@/lib/data'
import { cn } from '@/lib/utils'

const statusStyles: Record<Invoice['status'], string> = {
  paid: 'bg-primary/10 text-primary border-primary/20',
  pending: 'bg-chart-3/15 text-[oklch(0.52_0.14_75)] border-chart-3/25',
  overdue: 'bg-destructive/10 text-destructive border-destructive/20',
}

export function BillingView() {
  const [list, setList] = useState<Invoice[]>(initialInvoices)
  const [filter, setFilter] = useState<'all' | Invoice['status']>('all')
  const [detail, setDetail] = useState<Invoice | null>(null)
  const [createOpen, setCreateOpen] = useState(false)

  // new invoice form
  const [customer, setCustomer] = useState('')
  const [productId, setProductId] = useState(products[0].id)
  const [qty, setQty] = useState('1')

  const filtered = useMemo(
    () => list.filter((i) => filter === 'all' || i.status === filter),
    [list, filter],
  )

  const filterLabel =
    filter === 'all'
      ? 'All invoices'
      : filter.charAt(0).toUpperCase() + filter.slice(1)

  function createInvoice() {
    const product = products.find((p) => p.id === productId)
    const quantity = Number.parseInt(qty, 10)
    if (!customer.trim() || !product || !quantity || quantity < 1) {
      toast.error('Please complete all fields')
      return
    }
    const nextNumber = 2046 + list.length - initialInvoices.length
    const invoice: Invoice = {
      id: `inv-${Date.now()}`,
      number: `INV-${nextNumber}`,
      customer: customer.trim(),
      date: new Date().toISOString().slice(0, 10),
      status: 'pending',
      items: [
        {
          productId: product.id,
          name: product.name,
          quantity,
          unitPrice: product.sellPrice,
        },
      ],
    }
    setList((prev) => [invoice, ...prev])
    setCustomer('')
    setQty('1')
    setCreateOpen(false)
    toast.success('Invoice created', {
      description: `${invoice.number} for ${invoice.customer}.`,
    })
  }

  function removeInvoice(id: string) {
    setList((prev) => prev.filter((i) => i.id !== id))
    toast.success('Invoice deleted')
  }

  const selectedProduct = products.find((p) => p.id === productId)

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-lg bg-accent text-primary">
              <ReceiptText className="size-4" />
            </span>
            <div>
              <CardTitle>Invoices</CardTitle>
              <CardDescription>{filtered.length} invoices</CardDescription>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Select
              value={filter}
              onValueChange={(v) => setFilter(v as typeof filter)}
            >
              <SelectTrigger className="h-9 w-40">
                <SelectValue>{() => filterLabel}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="all">All invoices</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>

            <Dialog open={createOpen} onOpenChange={setCreateOpen}>
              <DialogTrigger render={<Button size="sm" />}>
                <Plus data-icon="inline-start" />
                New invoice
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create invoice</DialogTitle>
                  <DialogDescription>
                    Generate a new customer invoice.
                  </DialogDescription>
                </DialogHeader>
                <div className="flex flex-col gap-4 py-2">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium">Customer</label>
                    <Input
                      value={customer}
                      onChange={(e) => setCustomer(e.target.value)}
                      placeholder="e.g. Riverside Cafe"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium">Product</label>
                    <Select value={productId} onValueChange={setProductId}>
                      <SelectTrigger className="h-9 w-full">
                        <SelectValue>
                          {() => selectedProduct?.name ?? 'Select'}
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          {products.map((p) => (
                            <SelectItem key={p.id} value={p.id}>
                              {p.name} — {formatCurrency(p.sellPrice)}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium">Quantity</label>
                    <Input
                      type="number"
                      min={1}
                      value={qty}
                      onChange={(e) => setQty(e.target.value)}
                    />
                  </div>
                  {selectedProduct && (
                    <div className="flex items-center justify-between rounded-lg bg-muted px-3 py-2 text-sm">
                      <span className="text-muted-foreground">Total</span>
                      <span className="font-semibold">
                        {formatCurrency(
                          selectedProduct.sellPrice *
                            (Number.parseInt(qty, 10) || 0),
                        )}
                      </span>
                    </div>
                  )}
                </div>
                <DialogFooter>
                  <DialogClose render={<Button variant="outline" />}>
                    Cancel
                  </DialogClose>
                  <Button onClick={createInvoice}>Create invoice</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Items</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((inv) => (
                <TableRow key={inv.id}>
                  <TableCell className="font-medium">{inv.number}</TableCell>
                  <TableCell>{inv.customer}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(inv.date).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {inv.items.reduce((s, i) => s + i.quantity, 0)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums font-medium">
                    {formatCurrency(invoiceTotal(inv))}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={cn('capitalize', statusStyles[inv.status])}
                    >
                      {inv.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        size="icon-sm"
                        variant="ghost"
                        onClick={() => setDetail(inv)}
                        aria-label="View invoice"
                      >
                        <Eye />
                      </Button>
                      <Button
                        size="icon-sm"
                        variant="ghost"
                        onClick={() => removeInvoice(inv.id)}
                        aria-label="Delete invoice"
                      >
                        <Trash2 />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>

      <Dialog
        open={detail !== null}
        onOpenChange={(open) => !open && setDetail(null)}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{detail?.number}</DialogTitle>
            <DialogDescription>
              {detail?.customer} ·{' '}
              {detail &&
                new Date(detail.date).toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
                })}
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-2 py-2">
            {detail?.items.map((item) => (
              <div
                key={item.productId}
                className="flex items-center justify-between border-b border-border pb-2 text-sm last:border-0"
              >
                <div className="flex flex-col">
                  <span className="font-medium">{item.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {item.quantity} × {formatCurrency(item.unitPrice)}
                  </span>
                </div>
                <span className="tabular-nums font-medium">
                  {formatCurrency(item.quantity * item.unitPrice)}
                </span>
              </div>
            ))}
            <div className="mt-2 flex items-center justify-between text-base font-semibold">
              <span>Total</span>
              <span>{detail && formatCurrency(invoiceTotal(detail))}</span>
            </div>
          </div>
          <DialogFooter>
            <DialogClose render={<Button variant="outline" />}>Close</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  )
}
