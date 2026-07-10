import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { StockLevel } from '@/lib/insights'

const config: Record<StockLevel, { label: string; className: string }> = {
  critical: {
    label: 'Critical',
    className: 'bg-destructive/10 text-destructive border-destructive/20',
  },
  low: {
    label: 'Low',
    className:
      'bg-chart-3/15 text-chart-3 border-chart-3/25 [&]:text-[oklch(0.52_0.14_75)]',
  },
  healthy: {
    label: 'Healthy',
    className: 'bg-primary/10 text-primary border-primary/20',
  },
  overstocked: {
    label: 'Overstocked',
    className: 'bg-chart-2/15 text-chart-2 border-chart-2/25',
  },
}

export function StockBadge({ level }: { level: StockLevel }) {
  const c = config[level]
  return (
    <Badge variant="outline" className={cn('font-medium', c.className)}>
      {c.label}
    </Badge>
  )
}
