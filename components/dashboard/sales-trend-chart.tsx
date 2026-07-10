'use client'

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from 'recharts'
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'

const chartConfig = {
  units: {
    label: 'Units sold',
    color: 'var(--chart-1)',
  },
  forecast: {
    label: 'AI forecast',
    color: 'var(--chart-3)',
  },
} satisfies ChartConfig

interface Props {
  data: { day: string; units?: number; forecast?: number }[]
}

export function SalesTrendChart({ data }: Props) {
  return (
    <ChartContainer config={chartConfig} className="h-[280px] w-full">
      <AreaChart data={data} margin={{ left: 4, right: 12, top: 8 }}>
        <defs>
          <linearGradient id="fillUnits" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--color-units)" stopOpacity={0.35} />
            <stop offset="95%" stopColor="var(--color-units)" stopOpacity={0.02} />
          </linearGradient>
          <linearGradient id="fillForecast" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="var(--color-forecast)" stopOpacity={0.25} />
            <stop offset="95%" stopColor="var(--color-forecast)" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis
          dataKey="day"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          minTickGap={24}
        />
        <YAxis tickLine={false} axisLine={false} width={32} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <Area
          dataKey="units"
          type="monotone"
          fill="url(#fillUnits)"
          stroke="var(--color-units)"
          strokeWidth={2}
          connectNulls
        />
        <Area
          dataKey="forecast"
          type="monotone"
          fill="url(#fillForecast)"
          stroke="var(--color-forecast)"
          strokeWidth={2}
          strokeDasharray="5 4"
          connectNulls
        />
      </AreaChart>
    </ChartContainer>
  )
}
