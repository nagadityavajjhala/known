import type { CSSProperties } from 'react'

export function stagger(index: number, step = 60, base = 0): CSSProperties {
  return { '--reveal-delay': `${base + index * step}ms` } as CSSProperties
}
