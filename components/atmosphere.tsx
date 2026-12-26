'use client'

import { useEffect, useRef } from 'react'

const TILE = 180
const TILE_COUNT = 5
const FPS = 8

function buildTiles(): HTMLCanvasElement[] {
  const tiles: HTMLCanvasElement[] = []
  for (let t = 0; t < TILE_COUNT; t++) {
    const tile = document.createElement('canvas')
    tile.width = TILE
    tile.height = TILE
    const cx = tile.getContext('2d')
    if (!cx) continue
    const image = cx.createImageData(TILE, TILE)
    for (let i = 0; i < image.data.length; i += 4) {
      // Silver-halide speckle: a low silver haze with occasional brighter crystals
      const alpha = Math.random() < 0.02 ? Math.random() * 90 : Math.random() * 24
      image.data[i] = 255
      image.data[i + 1] = 255
      image.data[i + 2] = 255
      image.data[i + 3] = alpha
    }
    cx.putImageData(image, 0, 0)
    tiles.push(tile)
  }
  return tiles
}

/**
 * A full-viewport 35mm-style grain plate: animated speckle at 24fps, a soft
 * vignette, and the occasional wandering scratch or dust speck from a worn print.
 * Purely decorative, so it sits above everything and never intercepts pointers.
 */
export function Atmosphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const tiles = buildTiles()
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')

    let width = 0
    let height = 0
    const resize = () => {
      // Half-resolution canvas, stretched by CSS: coarser grain, cheaper frames
      width = Math.max(1, Math.ceil(window.innerWidth / 2))
      height = Math.max(1, Math.ceil(window.innerHeight / 2))
      canvas.width = width
      canvas.height = height
    }
    resize()
    window.addEventListener('resize', resize)

    let raf = 0
    let last = 0
    let frame = 0
    let scratchFrom = 0
    let scratchUntil = 0
    let scratchX = 0.5
    let nextScratch = 1100
    let dust: { x: number; y: number }[] = []

    const paint = (now: number) => {
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, width, height)

      const tile = tiles[(frame + Math.floor(now / 600)) % tiles.length]
      const pattern = ctx.createPattern(tile, 'repeat')
      if (pattern) {
        const ox = -Math.floor(Math.random() * TILE)
        const oy = -Math.floor(Math.random() * TILE)
        ctx.translate(ox, oy)
        ctx.fillStyle = pattern
        ctx.fillRect(-ox, -oy, width, height)
        ctx.setTransform(1, 0, 0, 1, 0, 0)
      }

      if (now > nextScratch) {
        scratchFrom = now
        scratchUntil = now + 90 + Math.random() * 240
        scratchX = 0.04 + Math.random() * 0.92
        nextScratch = now + 3600 + Math.random() * 5600
        dust = Array.from({ length: 1 + Math.floor(Math.random() * 2) }, () => ({
          x: Math.random(),
          y: Math.random(),
        }))
      }

      if (now < scratchUntil) {
        const life = (now - scratchFrom) / Math.max(1, scratchUntil - scratchFrom)
        ctx.fillStyle = `rgba(255,255,255,${(0.42 - life * 0.22).toFixed(3)})`
        ctx.fillRect(Math.floor(width * scratchX), 0, 1, height)
        for (const speck of dust) {
          ctx.fillRect(Math.floor(speck.x * width), Math.floor(speck.y * height), 2, 2)
        }
      }
    }

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      if (now - last < 1000 / FPS) return
      last = now
      frame += 1
      paint(now)
    }

    const start = () => {
      cancelAnimationFrame(raf)
      if (reduced.matches) {
        paint(0)
      } else {
        raf = requestAnimationFrame(loop)
      }
    }
    start()
    reduced.addEventListener('change', start)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      reduced.removeEventListener('change', start)
    }
  }, [])

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="film-grain-canvas pointer-events-none fixed inset-0 z-[300] h-full w-full"
      />
      <div aria-hidden="true" className="film-vignette pointer-events-none fixed inset-0 z-[60]" />
    </>
  )
}
