'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown, Menu, Moon, Sun, X } from 'lucide-react'
import { nav, site } from '@/lib/content'
import { cn } from '@/lib/utils'

type Theme = 'dark' | 'light'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState<Theme>('dark')
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')
  }, [])

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      setScrolled(window.scrollY > 24)
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    closeButtonRef.current?.focus({ preventScroll: true })
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      root.style.overflow = previous
      menuButtonRef.current?.focus({ preventScroll: true })
    }
  }, [open])

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next: Theme = current === 'dark' ? 'light' : 'dark'
      document.documentElement.dataset.theme = next
      try {
        localStorage.setItem('nav-theme', next)
      } catch {
        // Storage can be blocked; the theme still applies for this visit
      }
      return next
    })
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          'border-b transition-[background-color,border-color,backdrop-filter] duration-500',
          scrolled
            ? 'border-border bg-background/85 backdrop-blur-md'
            : 'border-transparent bg-transparent',
        )}
      >
        <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between gap-4 px-5 md:h-20 md:px-10">
          <a
            href="#top"
            className="flex shrink-0 items-baseline gap-2"
            aria-label="Nag Aditya Vajjhala — back to top"
          >
            <span className="font-serif text-lg font-bold tracking-[0.18em] md:text-xl">
              {site.monogram}
            </span>
            <span aria-hidden="true" className="text-primary">
              ✦
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-[10px] uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 md:gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex size-10 items-center justify-center border border-border text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {theme === 'dark' ? (
                <Sun className="size-4" aria-hidden="true" />
              ) : (
                <Moon className="size-4" aria-hidden="true" />
              )}
            </button>

            <a
              href={site.cv}
              download={site.cvFilename}
              className="hidden items-center gap-2 border border-primary px-4 py-2.5 text-[10px] uppercase tracking-[0.24em] text-foreground transition-colors hover:bg-primary hover:text-primary-foreground sm:inline-flex"
            >
              Download CV <ArrowDown className="size-3.5" aria-hidden="true" />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              className="flex size-10 items-center justify-center border border-border text-foreground lg:hidden"
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div aria-hidden="true" className="h-px w-full">
          <div
            className="h-full origin-left bg-primary"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </div>

      <div
        id="mobile-menu"
        aria-hidden={!open}
        inert={!open}
        className={cn(
          'fixed inset-0 z-40 flex flex-col overflow-y-auto bg-background transition-[opacity,visibility] duration-500 lg:hidden',
          open ? 'visible opacity-100' : 'invisible opacity-0',
        )}
      >
        <div className="flex h-16 shrink-0 items-center justify-between px-5 md:h-20 md:px-10">
          <span className="flex items-baseline gap-2">
            <span className="font-serif text-lg font-bold tracking-[0.18em]">{site.monogram}</span>
            <span aria-hidden="true" className="text-primary">
              ✦
            </span>
          </span>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="flex size-10 items-center justify-center border border-border text-foreground"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center px-5 py-6 md:px-10">
          {nav.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="group flex items-baseline gap-4 border-b border-border py-4"
            >
              <span className="font-serif text-sm text-primary">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="font-serif text-3xl leading-none transition-colors group-hover:text-primary md:text-4xl">
                {item.label}
              </span>
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 flex-col gap-4 px-5 pb-8 md:px-10">
          <a
            href={site.cv}
            download={site.cvFilename}
            className="inline-flex items-center justify-center gap-2 bg-primary px-5 py-4 text-[11px] uppercase tracking-[0.3em] text-primary-foreground"
          >
            Download CV <ArrowDown className="size-4" aria-hidden="true" />
          </a>
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
            <a href={`mailto:${site.email}`} className="hover:text-foreground">
              {site.email}
            </a>
            <span>{site.location}</span>
          </div>
        </div>
      </div>
    </header>
  )
}
