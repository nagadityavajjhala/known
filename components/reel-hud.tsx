'use client'

import { useEffect, useState } from 'react'
import { totalReels } from '@/lib/content'

/**
 * A quiet slate in the corner that always knows which reel you are watching.
 * Reads the `data-reel` / `data-reel-title` attributes set on each section.
 */
export function ReelHud() {
  const [active, setActive] = useState({ reel: '01', title: 'Title' })
  const [pastHero, setPastHero] = useState(false)

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.6)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-reel]'))
    if (!sections.length || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const el = entry.target as HTMLElement
          setActive({
            reel: el.dataset.reel ?? '01',
            title: el.dataset.reelTitle ?? 'Title',
          })
        }
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed bottom-5 right-6 z-40 hidden items-center gap-2.5 border border-border bg-background/85 px-3 py-2 backdrop-blur-sm transition-opacity duration-500 lg:flex ${
        pastHero ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <span className="reel-dot inline-block size-1.5 rounded-full bg-primary" />
      <span className="text-[10px] uppercase tracking-[0.3em] tabular-nums text-muted-foreground">
        Reel {active.reel} / {String(totalReels).padStart(2, '0')}
      </span>
      <span className="h-3 w-px bg-border" />
      <span className="text-[10px] uppercase tracking-[0.3em] text-foreground">{active.title}</span>
    </div>
  )
}
