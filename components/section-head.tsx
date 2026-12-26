import type { ReactNode } from 'react'
import { totalReels } from '@/lib/content'

export function SectionHead({
  reel,
  label,
  title,
  lead,
}: {
  reel: string
  label: string
  title: ReactNode
  lead?: ReactNode
}) {
  return (
    <header data-reveal className="mb-12 md:mb-16">
      <div className="flex items-center gap-4 text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
        <span className="whitespace-nowrap text-primary">Reel {reel}</span>
        <span aria-hidden="true" className="h-px flex-1 bg-border" />
        <span className="whitespace-nowrap">{label}</span>
        <span aria-hidden="true" className="hidden h-px w-8 bg-border sm:block" />
        <span className="hidden whitespace-nowrap tabular-nums sm:inline">
          {reel} / {String(totalReels).padStart(2, '0')}
        </span>
      </div>

      <h2 className="mt-6 max-w-5xl text-balance font-serif text-[clamp(2.4rem,6.2vw,5.5rem)] leading-[0.95] tracking-[-0.015em]">
        {title}
      </h2>

      {lead ? (
        <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
          {lead}
        </p>
      ) : null}
    </header>
  )
}
