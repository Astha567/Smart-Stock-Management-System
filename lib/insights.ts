// Rule-based analytics that power the "AI" demand prediction,
// stock alerts, and data-driven insights. No external model —
// uses moving averages, trend detection, and reorder logic.

import {
  products,
  suppliers,
  invoices,
  invoiceTotal,
  supplierById,
  type Product,
} from './data'

export type StockLevel = 'critical' | 'low' | 'healthy' | 'overstocked'

export interface ProductInsight {
  product: Product
  avgDailyDemand: number // moving average of recent sales
  forecast7d: number // predicted units sold next 7 days
  trend: number // % change recent vs prior window
  daysOfStock: number // stock / avgDailyDemand
  stockLevel: StockLevel
  suggestedReorder: number // units to order to cover lead time + buffer
}

function mean(arr: number[]): number {
  if (arr.length === 0) return 0
  return arr.reduce((a, b) => a + b, 0) / arr.length
}

export function getProductInsight(product: Product): ProductInsight {
  const h = product.salesHistory
  const recent = h.slice(-7)
  const prior = h.slice(-14, -7)
  const avgDailyDemand = mean(recent)
  const priorAvg = mean(prior)

  // Simple linear trend factor applied to a 7-day projection.
  const trend =
    priorAvg > 0 ? ((avgDailyDemand - priorAvg) / priorAvg) * 100 : 0
  const growthFactor = 1 + Math.max(-0.5, Math.min(0.5, trend / 100)) / 2
  const forecast7d = Math.round(avgDailyDemand * 7 * growthFactor)

  const daysOfStock =
    avgDailyDemand > 0 ? product.stock / avgDailyDemand : Infinity

  const supplier = supplierById(product.supplierId)
  const leadTime = supplier?.leadTimeDays ?? 3
  // Reorder enough to cover lead time demand + a 5-day safety buffer.
  const target = Math.ceil(avgDailyDemand * (leadTime + 5))
  const suggestedReorder = Math.max(0, target - product.stock)

  let stockLevel: StockLevel
  if (product.stock <= product.reorderPoint * 0.5 || daysOfStock < leadTime) {
    stockLevel = 'critical'
  } else if (product.stock <= product.reorderPoint) {
    stockLevel = 'low'
  } else if (daysOfStock > 45) {
    stockLevel = 'overstocked'
  } else {
    stockLevel = 'healthy'
  }

  return {
    product,
    avgDailyDemand: Math.round(avgDailyDemand * 10) / 10,
    forecast7d,
    trend: Math.round(trend),
    daysOfStock: Number.isFinite(daysOfStock)
      ? Math.round(daysOfStock)
      : 999,
    stockLevel,
    suggestedReorder,
  }
}

export function allInsights(): ProductInsight[] {
  return products.map(getProductInsight)
}

export function stockAlerts(): ProductInsight[] {
  return allInsights()
    .filter((i) => i.stockLevel === 'critical' || i.stockLevel === 'low')
    .sort((a, b) => a.daysOfStock - b.daysOfStock)
}

export interface KpiSummary {
  totalRevenue: number
  totalUnitsSold: number
  inventoryValue: number
  grossMargin: number // %
  lowStockCount: number
  activeSkus: number
  outstanding: number // unpaid invoice total
}

export function getKpis(): KpiSummary {
  const totalRevenue = invoices
    .filter((i) => i.status === 'paid')
    .reduce((sum, i) => sum + invoiceTotal(i), 0)

  const totalUnitsSold = invoices.reduce(
    (sum, i) => sum + i.items.reduce((s, item) => s + item.quantity, 0),
    0,
  )

  const inventoryValue = products.reduce(
    (sum, p) => sum + p.stock * p.costPrice,
    0,
  )

  let revenue = 0
  let cost = 0
  invoices.forEach((inv) => {
    inv.items.forEach((item) => {
      const p = products.find((pr) => pr.id === item.productId)
      revenue += item.quantity * item.unitPrice
      cost += item.quantity * (p?.costPrice ?? 0)
    })
  })
  const grossMargin = revenue > 0 ? ((revenue - cost) / revenue) * 100 : 0

  const outstanding = invoices
    .filter((i) => i.status !== 'paid')
    .reduce((sum, i) => sum + invoiceTotal(i), 0)

  return {
    totalRevenue,
    totalUnitsSold,
    inventoryValue,
    grossMargin: Math.round(grossMargin * 10) / 10,
    lowStockCount: stockAlerts().length,
    activeSkus: products.length,
    outstanding,
  }
}

// Aggregate daily sales across all products for the last 14 days.
export function salesTrend(): { day: string; units: number; forecast?: number }[] {
  const days = 14
  const totals = new Array(days).fill(0)
  products.forEach((p) => {
    p.salesHistory.forEach((v, idx) => {
      totals[idx] += v
    })
  })

  const today = new Date('2026-07-09')
  const series = totals.map((units, idx) => {
    const d = new Date(today)
    d.setDate(d.getDate() - (days - 1 - idx))
    return {
      day: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      units,
    }
  })

  // Append a 5-day forecast using moving average + trend.
  const recent = totals.slice(-7)
  const prior = totals.slice(-14, -7)
  const avg = mean(recent)
  const trend = mean(prior) > 0 ? (avg - mean(prior)) / mean(prior) : 0
  const forecast: { day: string; units?: number; forecast: number }[] = []
  let last = avg
  for (let i = 1; i <= 5; i++) {
    const d = new Date(today)
    d.setDate(d.getDate() + i)
    last = last * (1 + trend / 4)
    forecast.push({
      day: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      forecast: Math.round(last),
    })
  }

  // Bridge point so the forecast line connects to the actual line.
  const bridged = series.map((s) => ({ ...s, forecast: undefined as number | undefined }))
  if (bridged.length > 0) {
    bridged[bridged.length - 1].forecast = bridged[bridged.length - 1].units
  }
  return [...bridged, ...forecast]
}

export function categoryBreakdown(): { category: string; units: number; revenue: number }[] {
  const map = new Map<string, { units: number; revenue: number }>()
  invoices.forEach((inv) => {
    inv.items.forEach((item) => {
      const p = products.find((pr) => pr.id === item.productId)
      if (!p) return
      const entry = map.get(p.category) ?? { units: 0, revenue: 0 }
      entry.units += item.quantity
      entry.revenue += item.quantity * item.unitPrice
      map.set(p.category, entry)
    })
  })
  return [...map.entries()]
    .map(([category, v]) => ({ category, ...v }))
    .sort((a, b) => b.revenue - a.revenue)
}

export interface TopProduct {
  id: string
  name: string
  category: string
  unitsSold: number
  revenue: number
}

// Ranks products by revenue generated across all invoices.
export function topProducts(limit = 6): TopProduct[] {
  const map = new Map<string, TopProduct>()
  invoices.forEach((inv) => {
    inv.items.forEach((item) => {
      const p = products.find((pr) => pr.id === item.productId)
      const entry =
        map.get(item.productId) ??
        ({
          id: item.productId,
          name: item.name,
          category: p?.category ?? '—',
          unitsSold: 0,
          revenue: 0,
        } satisfies TopProduct)
      entry.unitsSold += item.quantity
      entry.revenue += item.quantity * item.unitPrice
      map.set(item.productId, entry)
    })
  })
  return [...map.values()]
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, limit)
}

// Builds a per-product demand forecast for the next `horizon` days
// using the moving-average + trend model from getProductInsight.
export function demandForecast(
  productId: string,
  horizon = 7,
): { day: string; actual?: number; forecast?: number }[] {
  const product = products.find((p) => p.id === productId)
  if (!product) return []

  const insight = getProductInsight(product)
  const today = new Date('2026-07-09')
  const trendFactor = insight.trend / 100

  // Recent 7 days of actuals.
  const actuals = product.salesHistory.slice(-7)
  const series = actuals.map((units, idx) => {
    const d = new Date(today)
    d.setDate(d.getDate() - (7 - idx))
    return {
      day: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      actual: units as number | undefined,
      forecast: undefined as number | undefined,
    }
  })
  if (series.length > 0) {
    series[series.length - 1].forecast = series[series.length - 1].actual
  }

  let last = insight.avgDailyDemand
  const forecast = []
  for (let i = 1; i <= horizon; i++) {
    const d = new Date(today)
    d.setDate(d.getDate() + i)
    last = last * (1 + trendFactor / 6)
    forecast.push({
      day: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      actual: undefined as number | undefined,
      forecast: Math.max(0, Math.round(last)),
    })
  }
  return [...series, ...forecast]
}

export interface AiInsight {
  id: string
  type: 'restock' | 'trend' | 'opportunity' | 'risk'
  title: string
  detail: string
}

// Generates narrative, data-driven insights from the rule-based analytics.
export function generateAiInsights(): AiInsight[] {
  const insights = allInsights()
  const out: AiInsight[] = []

  const critical = insights
    .filter((i) => i.stockLevel === 'critical')
    .sort((a, b) => a.daysOfStock - b.daysOfStock)

  critical.slice(0, 2).forEach((i) => {
    const supplier = supplierById(i.product.supplierId)
    out.push({
      id: `restock-${i.product.id}`,
      type: 'restock',
      title: `Reorder ${i.product.name} now`,
      detail: `Only ${i.daysOfStock} day${i.daysOfStock === 1 ? '' : 's'} of stock left at current demand (${i.avgDailyDemand}/day). Order ~${i.suggestedReorder} units from ${supplier?.name ?? 'supplier'} (${supplier?.leadTimeDays ?? 3}-day lead time).`,
    })
  })

  const rising = insights
    .filter((i) => i.trend >= 15)
    .sort((a, b) => b.trend - a.trend)[0]
  if (rising) {
    out.push({
      id: `trend-${rising.product.id}`,
      type: 'trend',
      title: `Demand rising for ${rising.product.name}`,
      detail: `Sales are up ${rising.trend}% week-over-week. Forecast is ${rising.forecast7d} units over the next 7 days — consider increasing par levels.`,
    })
  }

  const overstock = insights
    .filter((i) => i.stockLevel === 'overstocked')
    .sort((a, b) => b.daysOfStock - a.daysOfStock)[0]
  if (overstock) {
    out.push({
      id: `risk-${overstock.product.id}`,
      type: 'risk',
      title: `Excess stock on ${overstock.product.name}`,
      detail: `${overstock.product.stock} units in stock — roughly ${overstock.daysOfStock} days of demand. Capital is tied up; consider a promotion to move inventory.`,
    })
  }

  const cats = categoryBreakdown()
  if (cats.length > 0) {
    out.push({
      id: 'opp-category',
      type: 'opportunity',
      title: `${cats[0].category} is your top category`,
      detail: `${cats[0].category} drives the most revenue this period. Ensure high-velocity SKUs stay in stock to protect this segment.`,
    })
  }

  const lowRated = suppliers
    .filter((s) => s.onTimeRate < 85)
    .sort((a, b) => a.onTimeRate - b.onTimeRate)[0]
  if (lowRated) {
    out.push({
      id: `risk-supplier-${lowRated.id}`,
      type: 'risk',
      title: `${lowRated.name} delivery risk`,
      detail: `On-time rate is ${lowRated.onTimeRate}% with a ${lowRated.leadTimeDays}-day lead time. Build in extra safety stock or evaluate an alternate supplier.`,
    })
  }

  return out
}
