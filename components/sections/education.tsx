import { SectionHead } from '@/components/section-head'
import { education } from '@/lib/content'
import { stagger } from '@/lib/motion'

export function Education() {
  return (
    <section id="education" data-reel="04" data-reel-title="Education" className="relative border-t border-border">
      <div className="mx-auto w-full max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <SectionHead
          reel="04"
          label="Education Journey"
          title={
            <>
              A childhood measured in <em className="italic text-primary">first days</em> of school.
            </>
          }
          lead="Eight schools across India, Abu Dhabi, Rome, Malaysia, Bangladesh and Kazakhstan — an education that kept changing its language, and kept coming back to art. Now studying visual communication in Bhopal."
        />

        <ol className="border-t border-border">
          {education.map((entry, index) => (
            <li
              key={entry.school}
              data-reveal
              style={stagger(index, 50)}
              className="grid gap-2 border-b border-border py-7 md:grid-cols-12 md:items-baseline md:gap-8 md:py-8"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 md:col-span-3 md:items-start md:self-start">
                <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-primary" />
                <p className="text-[11px] uppercase tracking-[0.24em] text-primary">{entry.level}</p>
                {entry.current ? (
                  <span className="border border-primary/40 px-2.5 py-1 text-[9px] uppercase tracking-[0.28em] text-primary">
                    Current
                  </span>
                ) : null}
              </div>

              <div className="md:col-span-9">
                <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-8">
                  <h3 className="text-balance font-serif text-2xl leading-tight md:text-[1.9rem]">
                    {entry.school}
                  </h3>
                  <p className="shrink-0 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    {entry.place}
                  </p>
                </div>

                {entry.achievements?.length ? (
                  <ul className="mt-4 space-y-1.5">
                    {entry.achievements.map((achievement) => (
                      <li
                        key={achievement}
                        className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                      >
                        <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-primary" />
                        <span className="text-pretty">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
