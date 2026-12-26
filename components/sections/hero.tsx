import { site } from '@/lib/content'

export function Hero() {
  return (
    <section id="top" data-reel="01" data-reel-title="Title" className="relative overflow-hidden pt-28 md:pt-32">
      <div className="mx-auto flex min-h-[calc(100svh-7rem)] w-full max-w-[1400px] flex-col justify-between px-5 md:px-10">
        <div className="grid flex-1 grid-cols-1 items-center gap-12 py-8 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p
              className="hero-in flex items-center gap-3 text-[10px] uppercase tracking-[0.4em] text-muted-foreground"
              style={{ animationDelay: '140ms' }}
            >
              <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-primary" />
              Reel 01 — Title
            </p>

            <h1
              className="hero-in mt-6 font-serif text-[clamp(3rem,8.8vw,8.75rem)] leading-[0.9] tracking-[-0.02em]"
              style={{ animationDelay: '260ms' }}
            >
              <span className="block">Nag Aditya</span>
              <span className="block italic text-primary">
                Vajjhala<span className="not-italic text-foreground">.</span>
              </span>
            </h1>

            <p
              className="hero-in mt-8 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl"
              style={{ animationDelay: '440ms' }}
            >
              {site.tagline}
            </p>

            <div
              className="hero-in mt-9 flex flex-wrap items-center gap-3"
              style={{ animationDelay: '580ms' }}
            >
              <a
                href="#reels"
                className="inline-flex items-center gap-3 bg-primary px-7 py-4 text-[11px] uppercase tracking-[0.3em] text-primary-foreground transition-colors hover:bg-foreground hover:text-background"
              >
                Enter the reel <span aria-hidden="true">↓</span>
              </a>
              <a
                href={site.cv}
                download={site.cvFilename}
                className="inline-flex items-center gap-3 border border-border px-7 py-4 text-[11px] uppercase tracking-[0.3em] text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                Download CV <span aria-hidden="true">↓</span>
              </a>
            </div>

            <dl
              className="hero-in mt-12 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-4 border-t border-border pt-6 text-[10px] uppercase tracking-[0.28em] sm:grid-cols-3"
              style={{ animationDelay: '720ms' }}
            >
              <div>
                <dt className="text-muted-foreground">Portfolio</dt>
                <dd className="mt-1.5 text-foreground">{site.year}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Practice</dt>
                <dd className="mt-1.5 text-foreground">Visual art / posters / writing</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Based</dt>
                <dd className="mt-1.5 text-foreground">{site.location}</dd>
              </div>
            </dl>
          </div>

          <div className="hero-in lg:col-span-5" style={{ animationDelay: '340ms' }}>
            <figure className="relative mx-auto w-full max-w-[520px]">
              <div className="relative aspect-[4/5] overflow-hidden border border-border bg-card">
                <img
                  src="/known/hero.webp"
                  alt="Grainy red and orange portrait of Nag Aditya Vajjhala in profile, lit by out-of-focus film lights"
                  width={1800}
                  height={1799}
                  fetchPriority="high"
                  decoding="async"
                  className="projector-flicker absolute inset-0 size-full object-cover object-[60%_36%]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[radial-gradient(125%_100%_at_50%_45%,transparent_42%,var(--background)_140%)]"
                />
                <div
                  aria-hidden="true"
                  className="absolute left-3 top-3 flex items-center gap-2 text-[9px] uppercase tracking-[0.3em] text-foreground"
                >
                  <span className="reel-dot inline-block size-1.5 rounded-full bg-primary" /> Rec
                </div>
                <div
                  aria-hidden="true"
                  className="absolute right-3 top-3 text-[9px] uppercase tracking-[0.3em] text-foreground/70"
                >
                  35mm
                </div>
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-4 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                <span>Fig. 01 — Self portrait</span>
                <span>Portfolio / {site.year}</span>
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="flex items-center justify-between gap-6 border-t border-border py-5 text-[10px] uppercase tracking-[0.32em] text-muted-foreground">
          <span>{site.role}</span>
          <a href="#reels" className="hidden items-center gap-2 transition-colors hover:text-foreground sm:inline-flex">
            Scroll to explore <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  )
}
