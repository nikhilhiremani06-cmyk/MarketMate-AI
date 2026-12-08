import type { Metal } from '@/lib/data'
import { cn } from '@/lib/utils'

export function MetalDot({ metal, className }: { metal: Metal; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'size-2 shrink-0 rounded-full',
        metal === 'gold' && 'bg-gold',
        metal === 'silver' && 'bg-silver',
        metal === 'platinum' && 'bg-foreground/70',
        className,
      )}
    />
  )
}
