'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import type { LinkedinPost } from '@/lib/content'
import { stagger } from '@/lib/motion'

function InMark() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex size-8 shrink-0 items-center justify-center bg-primary text-sm font-bold lowercase leading-none text-primary-foreground"
    >
      in
    </span>
  )
}

export function LinkedinPostGrid({ posts }: { posts: LinkedinPost[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const [active, setActive] = useState<LinkedinPost | null>(null)

  function open(post: LinkedinPost, trigger: HTMLButtonElement) {
    triggerRef.current = trigger
    setActive(post)
    dialogRef.current?.showModal()
  }

  function close() {
    dialogRef.current?.close()
  }

  return (
    <>
      <div className="grid gap-6 md:grid-cols-3">
        {posts.map((post, index) => (
          <article
            key={post.slug}
            data-reveal
            style={stagger(index, 90)}
            className="group flex flex-col bg-foreground text-background"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src={post.cover.src}
                alt={post.cover.alt}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                style={{ objectPosition: post.cover.position ?? '50% 50%' }}
              />
            </div>

            <div className="flex flex-1 flex-col p-6 md:p-7">
              <div className="flex items-center justify-between gap-4">
                <InMark />
                <span className="text-[10px] uppercase tracking-[0.28em] text-background/60">
                  {post.tag} · {post.date}
                </span>
              </div>

              <h3 className="mt-6 text-balance font-serif text-[1.65rem] leading-[1.05] tracking-[-0.01em]">
                {post.title}
              </h3>

              <p className="mt-4 flex-1 text-pretty text-sm leading-relaxed text-background/75">
                {post.excerpt}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <button
                  type="button"
                  onClick={(event) => open(post, event.currentTarget)}
                  className="border-b border-primary pb-1 text-[10px] uppercase tracking-[0.28em] text-background transition-colors hover:border-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  Read full post
                </button>
                <a
                  href={post.postUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] uppercase tracking-[0.28em] text-background/60 underline-offset-4 transition-colors hover:text-background hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  On LinkedIn <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => {
          setActive(null)
          triggerRef.current?.focus()
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) close()
        }}
        aria-labelledby={active ? `linkedin-post-${active.slug}` : undefined}
        className="m-auto max-h-[88dvh] w-[min(92vw,780px)] max-w-none overflow-hidden border border-background/20 bg-foreground p-0 text-background backdrop:bg-black/80"
      >
        {active ? (
          <div className="flex max-h-[88dvh] flex-col">
            <div className="flex items-center justify-between gap-4 border-b border-background/15 px-6 py-4 md:px-8">
              <div className="flex items-center gap-3">
                <InMark />
                <p className="text-[10px] uppercase tracking-[0.28em] text-background/60">
                  LinkedIn post<span className="hidden sm:inline"> · Nag Aditya V.</span>
                </p>
              </div>
              <button
                type="button"
                autoFocus
                onClick={close}
                aria-label="Close post"
                className="inline-flex size-9 items-center justify-center border border-background/25 text-lg leading-none text-background transition-colors hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>

            <div className="overflow-y-auto overscroll-contain px-6 py-7 md:px-8 md:py-9">
              <p className="text-[10px] uppercase tracking-[0.28em] text-primary">
                {active.tag} · {active.date}
              </p>
              <h2
                id={`linkedin-post-${active.slug}`}
                className="mt-4 text-balance font-serif text-[clamp(1.9rem,4vw,2.75rem)] leading-[1.02] tracking-[-0.015em]"
              >
                {active.title}
              </h2>

              <div className="mt-6 space-y-4 text-pretty text-[15px] leading-relaxed text-background/85">
                {active.body.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)} className="whitespace-pre-line">
                    {paragraph}
                  </p>
                ))}
              </div>

              {active.hashtags ? (
                <p className="mt-5 text-sm leading-relaxed text-primary">
                  {active.hashtags.join(' ')}
                </p>
              ) : null}

              <div className="mt-8 grid grid-cols-2 items-start gap-3">
                {active.gallery.map((image) => (
                  <Image
                    key={image.src}
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    sizes="(min-width: 640px) 360px, 46vw"
                    className="h-auto w-full"
                  />
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-background/15 pt-6">
                <a
                  href={active.postUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-primary pb-1 text-[10px] uppercase tracking-[0.28em] text-background transition-colors hover:border-background focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  Open on LinkedIn <span aria-hidden="true">↗</span>
                </a>
                <p className="text-[10px] uppercase tracking-[0.24em] text-background/55">
                  Reposted from LinkedIn — likes &amp; comments live there
                </p>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  )
}
