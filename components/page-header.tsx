import type { ReactNode } from 'react'
import { SidebarTrigger } from '@/components/ui/sidebar'
import { Separator } from '@/components/ui/separator'

interface PageHeaderProps {
  title: string
  description: string
  actions?: ReactNode
}

export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <header className="sticky top-0 z-10 flex flex-col gap-3 border-b border-border bg-background/80 px-4 py-4 backdrop-blur-sm md:flex-row md:items-center md:justify-between md:px-6">
      <div className="flex items-start gap-3">
        <SidebarTrigger className="mt-0.5 md:mt-1" />
        <Separator orientation="vertical" className="hidden h-9 md:block" />
        <div className="flex flex-col gap-0.5">
          <h1 className="font-heading text-xl font-bold tracking-tight text-balance md:text-2xl">
            {title}
          </h1>
          <p className="text-sm text-muted-foreground text-pretty">
            {description}
          </p>
        </div>
      </div>
      {actions && (
        <div className="flex items-center gap-2 pl-9 md:pl-0">{actions}</div>
      )}
    </header>
  )
}
