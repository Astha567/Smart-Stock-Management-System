import { AlertTriangle } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { StockBadge } from '@/components/stock-badge'
import { stockAlerts } from '@/lib/insights'

export function StockAlerts() {
  const alerts = stockAlerts()

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
            <AlertTriangle className="size-4" />
          </span>
          <div>
            <CardTitle>Stock Alerts</CardTitle>
            <CardDescription>
              {alerts.length} item{alerts.length === 1 ? '' : 's'} need
              attention
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {alerts.map((a) => {
          const pct = Math.min(
            100,
            Math.round((a.product.stock / a.product.reorderPoint) * 100),
          )
          return (
            <div key={a.product.id} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex flex-col">
                  <span className="text-sm font-medium leading-tight">
                    {a.product.name}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {a.product.stock} in stock · {a.daysOfStock}d left
                  </span>
                </div>
                <StockBadge level={a.stockLevel} />
              </div>
              <Progress value={pct} className="h-1.5" />
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
