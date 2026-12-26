'use client'

import { useState } from 'react'
import type { ProgrammeItem } from '@/lib/content'

const PREVIEW_W = 224
const PREVIEW_H = 280

export function ReelIndex({ items }: { items: ProgrammeItem[] }) {
  const [active, setActive] = useState<number | null>(null)
  const [pointer, setPointer] = useState({ x: 0, y: 0 })

  return (
    <div
      className="relative"
      onMouseMove={(event) => setPointer({ x: event.clientX, y: event.clientY })}
      onMouseLeave={() => setActive(null)}
    >
      <ul className="border-t border-border">
        {items.map((item, index) => (
          <li key={item.n} className="border-b border-border" data-reveal>
            <a
              href={item.href}
              onMouseEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              onBlur={() => setActive(null)}
              className="group grid grid-cols-[2.25rem_1fr_auto] items-center gap-4 py-6 md:grid-cols-[4.5rem_1fr_11rem_2.5rem] md:gap-8 md:py-8"
            >
              <span className="font-serif text-sm text-primary md:text-base">{item.n}</span>
              <span className="min-w-0">
                <span className="block text-balance font-serif text-[clamp(1.6rem,3.4vw,3rem)] leading-[1.05] transition-[color,transform] duration-500 group-hover:text-primary md:group-hover:translate-x-3">
                  {item.title}
                </span>
                <span className="mt-2 block max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground">
                  {item.desc}
                </span>
              </span>
              <span className="hidden text-[10px] uppercase tracking-[0.28em] text-muted-foreground md:block">
                {item.label}
              </span>
              <span
                aria-hidden="true"
                className="justify-self-end text-xl text-muted-foreground transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
              >
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>

      {active !== null ? (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-40 hidden overflow-hidden border border-border bg-card shadow-2xl lg:block"
          style={{
            width: `${PREVIEW_W}px`,
            left: `${Math.min(pointer.x + 32, window.innerWidth - PREVIEW_W - 24)}px`,
            top: `${Math.min(
              Math.max(96, pointer.y - PREVIEW_H / 2),
              window.innerHeight - PREVIEW_H - 96,
            )}px`,
          }}
        >
          <img
            key={items[active].preview}
            src={items[active].preview}
            alt=""
            width={PREVIEW_W}
            height={PREVIEW_H}
            className="aspect-[4/5] w-full object-cover"
          />
        </div>
      ) : null}
    </div>
  )
}
