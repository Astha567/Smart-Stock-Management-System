'use client'

import { useMemo, useState } from 'react'
import { Search, PackagePlus, Boxes } from 'lucide-react'
import { toast } from 'sonner'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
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
import { StockBadge } from '@/components/stock-badge'
import {
  products as initialProducts,
  categories,
  supplierById,
  type Product,
} from '@/lib/data'
import { getProductInsight, type StockLevel } from '@/lib/insights'
import { cn } from '@/lib/utils'

const statusOptions: { value: string; label: string }[] = [
  { value: 'all', label: 'All statuses' },
  { value: 'critical', label: 'Critical' },
  { value: 'low', label: 'Low' },
  { value: 'healthy', label: 'Healthy' },
  { value: 'overstocked', label: 'Overstocked' },
]

export function InventoryView() {
  const [items, setItems] = useState<Product[]>(initialProducts)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [status, setStatus] = useState('all')

  const rows = useMemo(() => {
    return items
      .map((p) => ({ product: p, insight: getProductInsight(p) }))
      .filter(({ product, insight }) => {
        const matchesQuery =
          product.name.toLowerCase().includes(query.toLowerCase()) ||
          product.sku.toLowerCase().includes(query.toLowerCase())
        const matchesCategory =
          category === 'all' || product.category === category
        const matchesStatus =
          status === 'all' || insight.stockLevel === (status as StockLevel)
        return matchesQuery && matchesCategory && matchesStatus
      })
  }, [items, query, category, status])

  function handleRestock(product: Product, qty: number) {
    setItems((prev) =>
      prev.map((p) =>
        p.id === product.id ? { ...p, stock: p.stock + qty } : p,
      ),
    )
    toast.success('Purchase order created', {
      description: `Ordered ${qty} units of ${product.name}.`,
    })
  }

  const categoryLabel =
    category === 'all' ? 'All categories' : category
  const statusLabel =
    statusOptions.find((s) => s.value === status)?.label ?? 'All statuses'

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-lg bg-accent text-primary">
              <Boxes className="size-4" />
            </span>
            <div>
              <CardTitle>Products</CardTitle>
              <CardDescription>
                {rows.length} of {items.length} items
              </CardDescription>
            </div>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name or SKU"
                className="pl-9"
              />
            </div>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="h-9 w-full sm:w-44">
                <SelectValue>{() => categoryLabel}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="all">All categories</SelectItem>
                  {categories.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger className="h-9 w-full sm:w-40">
                <SelectValue>{() => statusLabel}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {statusOptions.map((s) => (
                    <SelectItem key={s.value} value={s.value}>
                      {s.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="w-40">Stock level</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Demand/day</TableHead>
                <TableHead className="text-right">Days left</TableHead>
                <TableHead className="text-right">Suggested</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map(({ product, insight }) => {
                const pct = Math.min(
                  100,
                  Math.round((product.stock / (product.reorderPoint * 1.5)) * 100),
                )
                const supplier = supplierById(product.supplierId)
                return (
                  <TableRow key={product.id}>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium">{product.name}</span>
                        <span className="text-xs text-muted-foreground">
                          {product.sku} · {supplier?.name}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {product.category}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-foreground">
                            {product.stock} units
                          </span>
                          <span className="text-muted-foreground">
                            / {product.reorderPoint}
                          </span>
                        </div>
                        <Progress
                          value={pct}
                          className={cn('h-1.5')}
                        />
                      </div>
                    </TableCell>
                    <TableCell>
                      <StockBadge level={insight.stockLevel} />
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {insight.avgDailyDemand}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {insight.daysOfStock > 90
                        ? '90+'
                        : `${insight.daysOfStock}d`}
                    </TableCell>
                    <TableCell className="text-right tabular-nums font-medium">
                      {insight.suggestedReorder > 0
                        ? `+${insight.suggestedReorder}`
                        : '—'}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        size="sm"
                        variant={
                          insight.stockLevel === 'critical' ||
                          insight.stockLevel === 'low'
                            ? 'default'
                            : 'outline'
                        }
                        disabled={insight.suggestedReorder === 0}
                        onClick={() =>
                          handleRestock(
                            product,
                            insight.suggestedReorder || 20,
                          )
                        }
                      >
                        <PackagePlus data-icon="inline-start" />
                        Restock
                      </Button>
                    </TableCell>
                  </TableRow>
                )
              })}
              {rows.length === 0 && (
                <TableRow>
                  <TableCell
                    colSpan={8}
                    className="py-10 text-center text-muted-foreground"
                  >
                    No products match your filters.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
