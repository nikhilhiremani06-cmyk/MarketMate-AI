import { ChartColumn } from 'lucide-react'
import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
        <ChartColumn className="size-4" strokeWidth={2.5} aria-hidden="true" />
      </span>
      <span className="text-base font-bold tracking-tight text-foreground">
        marketmate
        <sup className="ml-0.5 font-mono text-[9px] font-semibold text-primary">AI</sup>
      </span>
    </span>
  )
}
