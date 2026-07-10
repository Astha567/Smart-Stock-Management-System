'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Boxes,
  ReceiptText,
  Truck,
  LineChart,
  Sparkles,
  Package,
} from 'lucide-react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'
import { stockAlerts } from '@/lib/insights'

const nav = [
  { title: 'Dashboard', url: '/', icon: LayoutDashboard },
  { title: 'Inventory', url: '/inventory', icon: Boxes },
  { title: 'Billing', url: '/billing', icon: ReceiptText },
  { title: 'Suppliers', url: '/suppliers', icon: Truck },
  { title: 'Sales Reports', url: '/reports', icon: LineChart },
]

export function AppSidebar() {
  const pathname = usePathname()
  const alertCount = stockAlerts().length

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2.5 px-2 py-3">
          <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Package className="size-5" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-heading text-base font-bold tracking-tight">
              StockSense
            </span>
            <span className="text-xs text-muted-foreground">
              Smart Stock Manager
            </span>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {nav.map((item) => {
                const active =
                  item.url === '/'
                    ? pathname === '/'
                    : pathname.startsWith(item.url)
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      isActive={active}
                      tooltip={item.title}
                      render={<Link href={item.url} />}
                    >
                      <item.icon />
                      <span>{item.title}</span>
                      {item.title === 'Inventory' && alertCount > 0 && (
                        <span className="ml-auto flex min-w-5 items-center justify-center rounded-full bg-destructive px-1.5 text-[11px] font-semibold text-white">
                          {alertCount}
                        </span>
                      )}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <div className="m-2 rounded-xl border border-primary/20 bg-accent/60 p-3">
          <div className="mb-1 flex items-center gap-2">
            <Sparkles className="size-4 text-primary" />
            <span className="text-sm font-semibold text-accent-foreground">
              AI Assistant
            </span>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            Demand forecasts and reorder suggestions update automatically as
            sales come in.
          </p>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
