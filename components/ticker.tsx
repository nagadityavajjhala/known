import type { CSSProperties } from 'react'

export function Ticker({ items, duration = 52 }: { items: string[]; duration?: number }) {
  const row = (hidden: boolean) => (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((text) => (
        <span key={text} className="flex items-center">
          <span className="whitespace-nowrap px-6 font-serif text-lg italic tracking-[0.04em] md:px-10 md:text-2xl">
            {text}
          </span>
          <span aria-hidden="true" className="text-xs text-primary-foreground/60">
            ✦
          </span>
        </span>
      ))}
    </div>
  )

  return (
    <div className="ticker overflow-hidden border-y border-primary/50 bg-primary py-4 text-primary-foreground md:py-5">
      <div
        className="ticker-track"
        style={{ '--ticker-duration': `${duration}s` } as CSSProperties}
      >
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
