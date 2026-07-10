'use client'

import { useMemo, useState } from 'react'
import { TrendingUp, TrendingDown, Sparkles } from 'lucide-react'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import {
  Select,
  SelectContent,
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
import { Badge } from '@/components/ui/badge'
import { CategoryChart } from '@/components/dashboard/category-chart'
import { ForecastChart } from '@/components/reports/forecast-chart'
import { cn } from '@/lib/utils'
import { products, formatCurrency } from '@/lib/data'
import {
  categoryBreakdown,
  demandForecast,
  getProductInsight,
  topProducts,
} from '@/lib/insights'

export function ReportsView() {
  const [productId, setProductId] = useState(products[0].id)

  const forecast = useMemo(() => demandForecast(productId, 7), [productId])
  const insight = useMemo(() => {
    const p = products.find((pr) => pr.id === productId)!
    return getProductInsight(p)
  }, [productId])

  const categories = categoryBreakdown()
  const top = topProducts(6)

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex flex-col gap-1">
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="size-4 text-primary" />
                Demand forecast
              </CardTitle>
              <CardDescription>
                7-day AI projection based on moving average and trend.
              </CardDescription>
            </div>
            <Select value={productId} onValueChange={setProductId}>
              <SelectTrigger className="w-full sm:w-[220px]">
                <SelectValue>
                  {() => products.find((p) => p.id === productId)?.name}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {products.map((p) => (
                  <SelectItem key={p.id} value={p.id}>
                    {p.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <ForecastChart data={forecast} />
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <ForecastStat
                label="Avg. daily demand"
                value={`${insight.avgDailyDemand}`}
                sub="units/day"
              />
              <ForecastStat
                label="Next 7 days"
                value={`${insight.forecast7d}`}
                sub="forecasted units"
              />
              <ForecastStat
                label="Days of stock"
                value={insight.daysOfStock === 999 ? '—' : `${insight.daysOfStock}`}
                sub="at current pace"
              />
              <ForecastStat
                label="Trend"
                value={`${insight.trend > 0 ? '+' : ''}${insight.trend}%`}
                sub="week over week"
                trend={insight.trend}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Revenue by category</CardTitle>
            <CardDescription>Sales distribution this period.</CardDescription>
          </CardHeader>
          <CardContent>
            <CategoryChart data={categories} />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Top performing products</CardTitle>
          <CardDescription>
            Ranked by revenue generated across all sales.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Units sold</TableHead>
                <TableHead className="text-right">Revenue</TableHead>
                <TableHead className="text-right">Share</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {top.map((p) => {
                const totalRev = top.reduce((s, x) => s + x.revenue, 0)
                const share = totalRev > 0 ? (p.revenue / totalRev) * 100 : 0
                return (
                  <TableRow key={p.id}>
                    <TableCell className="font-medium">{p.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="font-normal">
                        {p.category}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {p.unitsSold}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {formatCurrency(p.revenue)}
                    </TableCell>
                    <TableCell className="text-right tabular-nums text-muted-foreground">
                      {share.toFixed(0)}%
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
          <p className="mt-3 text-xs text-muted-foreground">
            Showing the top {top.length} products by revenue this period.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}

function ForecastStat({
  label,
  value,
  sub,
  trend,
}: {
  label: string
  value: string
  sub: string
  trend?: number
}) {
  return (
    <div className="flex flex-col gap-0.5 rounded-lg border border-border bg-muted/40 p-3">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span
        className={cn(
          'flex items-center gap-1 font-heading text-lg font-semibold tabular-nums',
          trend !== undefined && trend > 0 && 'text-primary',
          trend !== undefined && trend < 0 && 'text-destructive',
        )}
      >
        {trend !== undefined && trend > 0 && <TrendingUp className="size-4" />}
        {trend !== undefined && trend < 0 && (
          <TrendingDown className="size-4" />
        )}
        {value}
      </span>
      <span className="text-xs text-muted-foreground">{sub}</span>
    </div>
  )
}
