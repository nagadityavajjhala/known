'use client'

import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'

export type ReelItem = {
  src: string
  alt: string
  width: number
  height: number
  eyebrow?: string
  title?: string
  desc?: string
}

/**
 * A sprocketed strip of frames that scrolls horizontally with snap points.
 * Keyboard users can focus the strip and use the arrow keys; the buttons page
 * through it for pointer users.
 */
export function MediaReel({
  items,
  label,
  variant = 'poster',
  note,
}: {
  items: ReelItem[]
  label: string
  variant?: 'poster' | 'postcard'
  note?: string
}) {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const isPoster = variant === 'poster'

  const scrollByPage = (direction: 1 | -1) => {
    const el = scrollerRef.current
    if (!el) return
    el.scrollBy({ left: direction * Math.round(el.clientWidth * 0.8), behavior: 'smooth' })
  }

  return (
    <div data-reveal>
      <div aria-hidden="true" className="sprockets h-4 w-full" />

      <div
        ref={scrollerRef}
        role="region"
        aria-label={label}
        tabIndex={0}
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto py-6 md:gap-8"
      >
        {items.map((item, index) => (
          <figure
            key={item.src}
            className={cn('group shrink-0 snap-start', isPoster ? 'w-[76vw] sm:w-auto' : 'w-[70vw] sm:w-auto')}
          >
            <div className="overflow-hidden border border-border bg-card">
              <img
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                loading="lazy"
                decoding="async"
                className={cn(
                  'object-cover transition-transform duration-700 group-hover:scale-[1.025]',
                  isPoster
                    ? 'aspect-[4/5] w-full md:aspect-auto md:h-[58vh] md:max-h-[560px] md:w-auto'
                    : 'h-[250px] w-full md:h-[340px] md:w-auto',
                )}
              />
            </div>

            {isPoster ? (
              <figcaption className="mt-5 max-w-[27rem]">
                <p className="text-[10px] uppercase tracking-[0.3em] text-primary">
                  {String(index + 1).padStart(2, '0')} — {item.eyebrow}
                </p>
                <h3 className="mt-3 font-serif text-2xl leading-none md:text-3xl">{item.title}</h3>
                <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>
              </figcaption>
            ) : (
              <figcaption className="mt-3 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                {item.eyebrow}
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      <div aria-hidden="true" className="sprockets h-4 w-full" />

      <div className="mt-6 flex items-center justify-between gap-6">
        <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{note}</p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={() => scrollByPage(-1)}
            aria-label="Scroll back"
            className="flex size-10 items-center justify-center border border-border text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByPage(1)}
            aria-label="Scroll forward"
            className="flex size-10 items-center justify-center border border-border text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}
