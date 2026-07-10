'use client'

import { useMemo, useState } from 'react'
import {
  Star,
  Mail,
  Phone,
  Clock,
  TruckIcon,
  Search,
  User,
} from 'lucide-react'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import { suppliers, products } from '@/lib/data'

function RatingStars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      <div className="flex">
        {[1, 2, 3, 4, 5].map((n) => (
          <Star
            key={n}
            className={cn(
              'size-3.5',
              n <= Math.round(rating)
                ? 'fill-chart-3 text-chart-3'
                : 'fill-muted text-muted',
            )}
          />
        ))}
      </div>
      <span className="text-xs font-medium text-muted-foreground">
        {rating.toFixed(1)}
      </span>
    </div>
  )
}

export function SupplierView() {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return suppliers
    return suppliers.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.contact.toLowerCase().includes(q) ||
        s.categories.some((c) => c.toLowerCase().includes(q)),
    )
  }, [query])

  return (
    <div className="flex flex-col gap-4">
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search suppliers, contacts, categories..."
          className="pl-9"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((supplier) => {
          const skuCount = products.filter(
            (p) => p.supplierId === supplier.id,
          ).length
          return (
            <Card key={supplier.id} className="flex flex-col">
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <CardTitle className="text-base">
                      {supplier.name}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-1.5">
                      <User className="size-3.5" />
                      {supplier.contact}
                    </CardDescription>
                  </div>
                  <Badge
                    variant={
                      supplier.status === 'active' ? 'secondary' : 'outline'
                    }
                    className="capitalize"
                  >
                    {supplier.status === 'on-hold' ? 'On hold' : 'Active'}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-4">
                <RatingStars rating={supplier.rating} />

                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1.5 text-muted-foreground">
                      <Clock className="size-3.5" />
                      On-time delivery
                    </span>
                    <span className="font-medium tabular-nums">
                      {supplier.onTimeRate}%
                    </span>
                  </div>
                  <Progress value={supplier.onTimeRate} />
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <TruckIcon className="size-3.5" />
                    <span>{supplier.leadTimeDays}-day lead</span>
                  </div>
                  <div className="text-muted-foreground">
                    {skuCount} SKU{skuCount === 1 ? '' : 's'} supplied
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {supplier.categories.map((c) => (
                    <Badge key={c} variant="outline" className="font-normal">
                      {c}
                    </Badge>
                  ))}
                </div>

                <Separator />

                <div className="flex flex-col gap-1.5 text-sm text-muted-foreground">
                  <a
                    href={`mailto:${supplier.email}`}
                    className="flex items-center gap-2 transition-colors hover:text-foreground"
                  >
                    <Mail className="size-3.5" />
                    {supplier.email}
                  </a>
                  <span className="flex items-center gap-2">
                    <Phone className="size-3.5" />
                    {supplier.phone}
                  </span>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
