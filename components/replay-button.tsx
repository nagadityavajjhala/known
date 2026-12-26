'use client'

import { cn } from '@/lib/utils'

export function ReplayButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event('reel:replay'))}
      className={cn(
        'inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.32em] text-muted-foreground transition-colors hover:text-primary',
        className,
      )}
    >
      <span aria-hidden="true">↻</span> Replay opening reel
    </button>
  )
}
