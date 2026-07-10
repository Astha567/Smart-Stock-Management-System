import type { LucideIcon } from 'lucide-react'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface StatCardProps {
  label: string
  value: string
  icon: LucideIcon
  delta?: number
  hint?: string
}

export function StatCard({ label, value, icon: Icon, delta, hint }: StatCardProps) {
  const positive = (delta ?? 0) >= 0
  return (
    <Card className="gap-0">
      <CardContent className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-muted-foreground">
            {label}
          </span>
          <span className="flex size-9 items-center justify-center rounded-lg bg-accent text-primary">
            <Icon className="size-4.5" />
          </span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="font-heading text-2xl font-bold tracking-tight">
            {value}
          </span>
          <div className="flex items-center gap-1.5 text-xs">
            {delta !== undefined && (
              <span
                className={cn(
                  'flex items-center gap-0.5 rounded-md px-1.5 py-0.5 font-semibold',
                  positive
                    ? 'bg-primary/10 text-primary'
                    : 'bg-destructive/10 text-destructive',
                )}
              >
                {positive ? (
                  <ArrowUpRight className="size-3" />
                ) : (
                  <ArrowDownRight className="size-3" />
                )}
                {Math.abs(delta)}%
              </span>
            )}
            {hint && <span className="text-muted-foreground">{hint}</span>}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
