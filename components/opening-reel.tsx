'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

type Phase = 'pending' | 'leader' | 'title' | 'exit' | 'done'

const LEADER_FROM = 5
const LEADER_STEP_MS = 560
const TITLE_HOLD_MS = 4800
const EXIT_MS = 950

/**
 * The old-cinema opening: an academy leader countdown (5 → 1) with a sweeping
 * wedge and projection crosshair, then a title card that introduces Nag.
 * Plays once on load, can be skipped with the button or Escape, and can be
 * replayed from the footer. The global grain plate sits above this overlay.
 */
export function OpeningReel() {
  const [phase, setPhase] = useState<Phase>('pending')
  const [count, setCount] = useState(LEADER_FROM)
  const skipRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.documentElement.dataset.intro = 'done'
      setPhase('done')
      return
    }
    setCount(LEADER_FROM)
    setPhase('leader')
  }, [])

  const active = phase === 'leader' || phase === 'title' || phase === 'exit'

  useEffect(() => {
    if (!active) return
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = previous
    }
  }, [active])

  useEffect(() => {
    if (phase !== 'leader') return
    if (count <= 0) {
      const id = window.setTimeout(() => setPhase('title'), 160)
      return () => window.clearTimeout(id)
    }
    const id = window.setTimeout(() => setCount((current) => current - 1), LEADER_STEP_MS)
    return () => window.clearTimeout(id)
  }, [phase, count])

  useEffect(() => {
    if (phase !== 'title') return
    const id = window.setTimeout(() => setPhase('exit'), TITLE_HOLD_MS)
    return () => window.clearTimeout(id)
  }, [phase])

  useEffect(() => {
    if (phase !== 'exit') return
    const id = window.setTimeout(() => setPhase('done'), EXIT_MS)
    return () => window.clearTimeout(id)
  }, [phase])

  useEffect(() => {
    if (phase !== 'done') return
    document.documentElement.dataset.intro = 'done'
  }, [phase])

  const finish = useCallback(() => {
    // Hand focus to the page now so it never sits inside the dissolving overlay
    document.getElementById('main')?.focus({ preventScroll: true })
    setPhase((current) => (current === 'leader' || current === 'title' ? 'exit' : current))
  }, [])

  useEffect(() => {
    if (phase !== 'leader' && phase !== 'title') return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        finish()
      } else if (phase === 'title' && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault()
        finish()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [phase, finish])

  useEffect(() => {
    const replay = () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      delete document.documentElement.dataset.intro
      window.scrollTo({ top: 0, behavior: 'auto' })
      setCount(LEADER_FROM)
      setPhase('leader')
    }
    window.addEventListener('reel:replay', replay)
    return () => window.removeEventListener('reel:replay', replay)
  }, [])

  if (phase === 'pending' || phase === 'done') return null

  return (
    <div
      className="opening"
      data-phase={phase}
      role="dialog"
      aria-modal="true"
      aria-label="Opening title reel — Nag Aditya Vajjhala"
    >
      <div className="reel-flicker absolute inset-0">
        {phase === 'leader' ? <LeaderFrame count={count} /> : null}
        {phase !== 'leader' ? <TitleCard onEnter={finish} /> : null}
      </div>

      {phase === 'exit' ? (
        <div aria-hidden="true" className="reel-burn pointer-events-none absolute inset-0 mix-blend-screen" />
      ) : null}

      {phase !== 'exit' ? (
        <button
          ref={skipRef}
          type="button"
          onClick={finish}
          className="absolute right-5 top-5 z-10 inline-flex items-center gap-3 border border-reel-ink/30 px-4 py-2.5 text-[10px] uppercase tracking-[0.32em] text-reel-ink/75 transition-colors hover:border-reel-red hover:bg-reel-red hover:text-reel-ink md:right-8 md:top-8"
        >
          Skip intro <span aria-hidden="true" className="text-reel-ink/60">esc</span>
        </button>
      ) : null}
    </div>
  )
}

function LeaderFrame({ count }: { count: number }) {
  return (
    <div className="absolute inset-0 grid place-items-center overflow-hidden">
      <div aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-reel-ink/20" />
      <div aria-hidden="true" className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-reel-ink/20" />

      <div className="reel-weave relative">
        <div className="relative grid size-[min(64vmin,560px)] place-items-center rounded-full border border-reel-ink/55">
          <div aria-hidden="true" className="absolute inset-[6%] rounded-full border border-reel-ink/20" />
          <div aria-hidden="true" className="leader-sweep absolute inset-0 rounded-full" />
          <span
            key={count}
            className="leader-number relative font-serif text-[clamp(5rem,19vmin,13rem)] leading-none tabular-nums text-reel-ink"
          >
            {count > 0 ? count : ''}
          </span>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute left-5 top-6 text-[10px] uppercase tracking-[0.35em] text-reel-ink/60 md:left-8 md:top-9"
      >
        Picture start
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-6 flex items-end justify-between px-5 text-[10px] uppercase tracking-[0.35em] text-reel-ink/60 md:bottom-9 md:px-8"
      >
        <span>35mm · 24 fps</span>
        <span className="hidden sm:inline">Reel 01 — Title</span>
      </div>
    </div>
  )
}

function TitleCard({ onEnter }: { onEnter: () => void }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center overflow-y-auto px-6 text-center">
      <div className="reel-weave flex flex-col items-center">
        <p
          className="intro-rise text-[10px] uppercase tracking-[0.45em] text-reel-ink/70"
          style={{ animationDelay: '60ms' }}
        >
          A portfolio in six reels
        </p>
        <p
          className="intro-rise mt-7 text-[10px] uppercase tracking-[0.5em] text-reel-ink/70"
          style={{ animationDelay: '220ms' }}
        >
          Introducing
        </p>
        <h2
          className="intro-rise mt-5 font-serif text-[clamp(2.8rem,9.5vw,8.5rem)] leading-[0.92] tracking-[-0.015em]"
          style={{ animationDelay: '380ms' }}
        >
          <span className="block">Nag Aditya</span>
          <span className="block italic text-reel-red">Vajjhala</span>
        </h2>
        <p
          className="intro-rise mt-7 flex items-center gap-4 text-[10px] uppercase tracking-[0.4em] text-reel-ink/80"
          style={{ animationDelay: '620ms' }}
        >
          <span aria-hidden="true" className="h-px w-8 bg-reel-ink/40 md:w-14" />
          Artist · Designer · Writer
          <span aria-hidden="true" className="h-px w-8 bg-reel-ink/40 md:w-14" />
        </p>
        <p
          className="intro-rise mt-7 max-w-xl text-pretty text-sm leading-relaxed text-reel-ink/72 md:text-base"
          style={{ animationDelay: '820ms' }}
        >
          Movie posters, fine art, writing and designed objects — shaped by atmosphere, narrative and
          visual direction.
        </p>
        <p
          className="intro-rise mt-5 text-[10px] uppercase tracking-[0.35em] text-reel-ink/55"
          style={{ animationDelay: '980ms' }}
        >
          Bhubaneswar · Rome · Almaty · Dhaka · Penang
        </p>
        <button
          type="button"
          onClick={onEnter}
          className="intro-rise mt-11 inline-flex items-center gap-3 border border-reel-ink/50 px-7 py-4 text-[11px] uppercase tracking-[0.35em] text-reel-ink transition-colors hover:border-reel-red hover:bg-reel-red hover:text-reel-ink"
          style={{ animationDelay: '1180ms' }}
        >
          Enter the theatre <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  )
}
