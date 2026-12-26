import { SectionHead } from '@/components/section-head'
import { disciplines, dossier, site } from '@/lib/content'
import { stagger } from '@/lib/motion'

const facts = [
  ['Name', 'Nag Aditya Vajjhala'],
  ['Practice', 'Artist · Designer · Writer'],
  ['Alias', 'Adixmp'],
  ['Currently', 'B.Des Visual Communication, Bhopal'],
  ['By birth', 'Indian'],
  ['By heart', 'Global citizen'],
]

export function About() {
  return (
    <section id="about" data-reel="03" data-reel-title="Who I Am" className="relative border-t border-border">
      <div className="mx-auto w-full max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <SectionHead
          reel="03"
          label="Who I Am"
          title={
            <>
              Who <em className="italic text-primary">I</em> Am
            </>
          }
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-6 text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl lg:col-span-7">
            <p data-reveal>
              {"I'm "}
              <strong className="font-medium text-foreground">Nag Aditya Vajjhala</strong>
              {
                " — a passionate artist and designer dedicated to inspiring, and conveying visionary ideas while capturing life's most genuine moments."
              }
            </p>
            <p data-reveal style={stagger(0, 0, 80)}>
              {'I specialize in '}
              <span className="text-primary">fine arts and graphic design</span>
              {
                ' — poster design, web design, digital illustration, sculpture, and photography — blending creativity and storytelling to create designs that resonate.'
              }
            </p>
            <p data-reveal style={stagger(0, 0, 160)}>
              {
                'Every design I make is a reflection of my commitment to authenticity, artistry, and emotion. Currently completing my IBDP with a focus on HL Visual Arts, while actively working as a Graphic Designer and building a body of work that spans canvas, code, and clay.'
              }
            </p>

            <blockquote
              data-reveal
              style={stagger(0, 0, 120)}
              className="border-l-2 border-primary pl-6 font-serif text-2xl leading-snug text-foreground md:text-3xl"
            >
              {
                "An artist, designer, and lifelong learner, I draw inspiration from the world around me. Having lived across Dubai, Rome, Malaysia, Bangladesh, Kazakhstan, and India, I've developed an appreciation for diverse cultures, perspectives, and ways of thinking."
              }
            </blockquote>

            <p data-reveal className="text-base leading-relaxed md:text-lg">
              {
                'An IB Diploma Programme graduate, I am currently pursuing a B.Des in Visual Communication at Jagran Lakecity University, Bhopal. My interests lie at the intersection of art, design, and technology — from traditional sketching and digital illustration to visual communication and creative problem-solving. I am curious about how technology can enhance creativity and learning, and I value collaboration, adaptability, and continuous exploration in everything I do.'
              }
            </p>
          </div>

          <aside className="lg:col-span-5">
            <div
              data-reveal
              className="border border-border bg-card/60 p-7 md:p-9 lg:sticky lg:top-28"
            >
              <p className="text-[10px] uppercase tracking-[0.35em] text-primary">Dossier</p>

              <dl className="mt-7 space-y-5">
                {facts.map(([label, value]) => (
                  <div
                    key={label}
                    className="grid grid-cols-[6rem_1fr] gap-4 border-b border-border pb-4 text-sm last:border-b-0 last:pb-0"
                  >
                    <dt className="pt-1 text-[10px] uppercase tracking-[0.26em] text-muted-foreground">
                      {label}
                    </dt>
                    <dd className="text-foreground">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex flex-col gap-3">
                <a
                  href={site.cv}
                  download={site.cvFilename}
                  className="inline-flex items-center justify-between gap-3 bg-primary px-5 py-4 text-[11px] uppercase tracking-[0.28em] text-primary-foreground transition-colors hover:bg-foreground hover:text-background"
                >
                  Download CV <span aria-hidden="true">↓</span>
                </a>
                <a
                  href={site.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-3 border border-border px-5 py-4 text-[11px] uppercase tracking-[0.28em] text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  LinkedIn / iamnag <span aria-hidden="true">↗</span>
                </a>
              </div>

              <a
                href={site.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block text-[11px] uppercase tracking-[0.28em] text-muted-foreground transition-colors hover:text-foreground"
              >
                @nagadityavajjhala ↗
              </a>
            </div>
          </aside>
        </div>

        <div className="mt-20 md:mt-28">
          <div
            data-reveal
            className="flex items-center gap-4 text-[10px] uppercase tracking-[0.35em] text-muted-foreground"
          >
            <span className="text-primary">Disciplines</span>
            <span aria-hidden="true" className="h-px flex-1 bg-border" />
          </div>

          <ul className="mt-6 grid grid-cols-1 border-l border-t border-border sm:grid-cols-2 lg:grid-cols-4">
            {disciplines.map((discipline, index) => (
              <li
                key={discipline.n}
                data-reveal
                style={stagger(index, 50)}
                className="group border-b border-r border-border p-6 transition-colors hover:bg-card md:p-8"
              >
                <span className="font-serif text-xs text-primary">{discipline.n}</span>
                <h3 className="mt-6 font-serif text-2xl leading-none transition-transform duration-500 group-hover:translate-x-1 md:text-[1.75rem]">
                  {discipline.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{discipline.sub}</p>
              </li>
            ))}
          </ul>
        </div>

        <div
          data-reveal
          className="mt-16 grid gap-10 border-t border-border pt-10 md:grid-cols-3 md:gap-8"
        >
          <div>
            <h3 className="text-[10px] uppercase tracking-[0.35em] text-primary">
              Software & Studio
            </h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {dossier.studio.map((item) => (
                <li
                  key={item}
                  className="border border-border px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] text-muted-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] uppercase tracking-[0.35em] text-primary">Soft Skills</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {dossier.soft.map((item) => (
                <li
                  key={item}
                  className="border border-border px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] text-muted-foreground"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] uppercase tracking-[0.35em] text-primary">Languages</h3>
            <ul className="mt-5">
              {dossier.languages.map((language) => (
                <li
                  key={language.name}
                  className="flex items-baseline gap-3 border-b border-border py-2.5 text-sm first:pt-0"
                >
                  <span className="text-foreground">{language.name}</span>
                  <span aria-hidden="true" className="h-px flex-1 bg-border" />
                  <span className="text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                    {language.level}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
