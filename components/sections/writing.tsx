import { SectionHead } from '@/components/section-head'
import { articles, site } from '@/lib/content'
import { stagger } from '@/lib/motion'

export function Writing() {
  return (
    <section id="writing" data-reel="13" data-reel-title="Writing" className="relative border-t border-border">
      <div className="mx-auto w-full max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <SectionHead
          reel="13"
          label="Writing on Medium"
          title={
            <>
              Writing on <em className="italic text-primary">Medium</em>.
            </>
          }
          lead={
            <>
              {'I also write on Medium under the name '}
              <span className="text-foreground">Adixmp</span>
              {
                ' — mainly film criticism, visual commentary, and essays that sit between design and history.'
              }
            </>
          }
        />

        <div
          data-reveal
          className="mb-10 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6"
        >
          <p className="max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground">
            {
              'These pieces extend the portfolio beyond visuals. They show how I think, analyse, and write — not just how I design.'
            }
          </p>
          <a
            href={site.links.medium}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 border border-border px-5 py-3 text-[10px] uppercase tracking-[0.28em] text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            Visit profile <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="grid gap-12 md:grid-cols-3 md:gap-6">
          {articles.map((article, index) => (
            <article key={article.href} data-reveal style={stagger(index, 80)} className="group flex h-full flex-col">
              <a
                href={article.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden border border-border bg-card"
                aria-label={`Read on Medium: ${article.title}`}
              >
                <img
                  src={article.image}
                  alt={article.alt}
                  width={article.width}
                  height={article.height}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[9/16] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </a>

              <p className="mt-5 text-[10px] uppercase tracking-[0.3em] text-primary">{article.read}</p>
              <h3 className="mt-3 text-balance font-serif text-2xl leading-[1.08]">
                <a
                  href={article.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-primary"
                >
                  {article.title}
                </a>
              </h3>
              <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                {article.desc}
              </p>
              <a
                href={article.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-2 pt-6 text-[11px] uppercase tracking-[0.3em] text-foreground transition-colors hover:text-primary"
              >
                Read article <span aria-hidden="true">→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
