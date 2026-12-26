import { SectionHead } from '@/components/section-head'
import { experience } from '@/lib/content'
import { stagger } from '@/lib/motion'
import { cn } from '@/lib/utils'

export function Experience() {
  return (
    <section id="experience" data-reel="08" data-reel-title="Experience" className="relative border-t border-border">
      <div className="mx-auto w-full max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <SectionHead
          reel="08"
          label="Work Experience"
          title={
            <>
              The work, <em className="italic text-primary">in credits</em>.
            </>
          }
          lead="Founding, freelancing, interning and teaching — the roles that taught me how a studio actually runs."
        />

        <div className="grid gap-5 md:grid-cols-2 md:gap-6">
          {experience.map((role, index) => (
            <article
              key={`${role.org}-${role.role}`}
              data-reveal
              style={stagger(index, 60)}
              className={cn(
                'flex h-full flex-col border border-border bg-card/50 p-7 transition-colors hover:border-foreground/30 md:p-9',
                role.current && 'border-primary/50',
              )}
            >
              <div className="flex items-center justify-between gap-4 text-[10px] uppercase tracking-[0.28em]">
                <span className="text-primary">{role.period}</span>
                <span className="inline-flex items-center gap-2 text-muted-foreground">
                  {role.current ? (
                    <span aria-hidden="true" className="reel-dot inline-block size-1.5 rounded-full bg-primary" />
                  ) : null}
                  {role.status}
                </span>
              </div>

              <h3 className="mt-7 text-balance font-serif text-3xl leading-[1.02] md:text-4xl">
                {role.org}
              </h3>
              <p className="mt-3 text-[11px] uppercase tracking-[0.26em] text-muted-foreground">
                <span aria-hidden="true" className="text-primary">
                  ◆
                </span>{' '}
                {role.role}
              </p>

              <p className="mt-5 text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
                {role.desc}
              </p>

              <div className="mt-auto pt-7">
                <ul className="flex flex-wrap gap-2">
                  {role.tags.map((tag) => (
                    <li
                      key={tag}
                      className="border border-border px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-muted-foreground"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                {role.href ? (
                  <a
                    href={role.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-3 border-b border-primary pb-1 text-[11px] uppercase tracking-[0.3em] text-foreground transition-colors hover:text-primary"
                  >
                    {role.hrefLabel} <span aria-hidden="true">↗</span>
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
