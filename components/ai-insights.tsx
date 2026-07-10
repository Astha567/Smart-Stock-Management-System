import {
  Sparkles,
  PackagePlus,
  TrendingUp,
  Lightbulb,
  AlertTriangle,
  type LucideIcon,
} from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { generateAiInsights, type AiInsight } from '@/lib/insights'
import { cn } from '@/lib/utils'

const meta: Record<
  AiInsight['type'],
  { icon: LucideIcon; className: string; tag: string }
> = {
  restock: {
    icon: PackagePlus,
    className: 'bg-destructive/10 text-destructive',
    tag: 'Restock',
  },
  trend: {
    icon: TrendingUp,
    className: 'bg-primary/10 text-primary',
    tag: 'Trend',
  },
  opportunity: {
    icon: Lightbulb,
    className: 'bg-chart-2/15 text-chart-2',
    tag: 'Opportunity',
  },
  risk: {
    icon: AlertTriangle,
    className: 'bg-chart-3/15 text-[oklch(0.52_0.14_75)]',
    tag: 'Risk',
  },
}

export function AiInsights() {
  const insights = generateAiInsights()

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Sparkles className="size-4" />
          </span>
          <div>
            <CardTitle>AI Insights</CardTitle>
            <CardDescription>Generated from live demand signals</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {insights.map((insight) => {
          const m = meta[insight.type]
          return (
            <div
              key={insight.id}
              className="flex gap-3 rounded-xl border border-border bg-card p-3 transition-colors hover:bg-accent/40"
            >
              <span
                className={cn(
                  'flex size-9 shrink-0 items-center justify-center rounded-lg',
                  m.className,
                )}
              >
                <m.icon className="size-4.5" />
              </span>
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold leading-tight">
                    {insight.title}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {insight.detail}
                </p>
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
