'use client'

import { useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { cn } from '@/lib/utils'

export type RollingItem = {
  src: string
  alt: string
  width: number
  height: number
  caption: string
}

function Frame({ item }: { item: RollingItem }) {
  return (
    <li className="shrink-0">
      <figure>
        <div className="overflow-hidden border border-border bg-card">
          <img
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            loading="lazy"
            decoding="async"
            className="h-[220px] w-auto object-cover md:h-[320px]"
          />
        </div>
        <figcaption className="mt-3 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          {item.caption}
        </figcaption>
      </figure>
    </li>
  )
}

/**
 * An endless, looping photo carousel. The strip is duplicated so the CSS
 * translate can loop without a visible seam, pauses on hover, and offers an
 * explicit pause control for keyboard and touch users.
 */
export function RollingGallery({
  items,
  label,
  note,
  caption,
}: {
  items: RollingItem[]
  label: string
  note: string
  caption: string
}) {
  const [paused, setPaused] = useState(false)

  return (
    <div data-reveal>
      <div className="mb-4 flex items-center justify-end">
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-pressed={paused}
          className="inline-flex items-center gap-2 border border-border px-3 py-1.5 text-[10px] uppercase tracking-[0.26em] text-muted-foreground transition-colors hover:border-primary hover:text-primary"
        >
          {paused ? (
            <Play className="size-3" aria-hidden="true" />
          ) : (
            <Pause className="size-3" aria-hidden="true" />
          )}
          {paused ? 'Resume roll' : 'Pause roll'}
        </button>
      </div>

      <div aria-hidden="true" className="sprockets h-4 w-full" />

      <div role="region" aria-label={label} className="roll-viewport py-6">
        <div
          className={cn('roll-track', paused && 'roll-paused')}
          style={{ '--roll-duration': `${items.length * 3.4}s` } as React.CSSProperties}
        >
          <ul className="flex shrink-0 items-end gap-5 pr-5 md:gap-8 md:pr-8">
            {items.map((item) => (
              <Frame key={item.src} item={item} />
            ))}
          </ul>
          <ul aria-hidden="true" className="flex shrink-0 items-end gap-5 pr-5 md:gap-8 md:pr-8">
            {items.map((item) => (
              <Frame key={`${item.src}-loop`} item={item} />
            ))}
          </ul>
        </div>
      </div>

      <div aria-hidden="true" className="sprockets h-4 w-full" />

      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-3">
        <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{note}</p>
        <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{caption}</p>
      </div>
    </div>
  )
}
