import { SectionHead } from '@/components/section-head'
import { clientNotes, clients } from '@/lib/content'
import { stagger } from '@/lib/motion'

export function ClientWork() {
  return (
    <section id="clients" data-reel="10" data-reel-title="Client Work" className="relative border-t border-border">
      <div className="mx-auto w-full max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <SectionHead
          reel="10"
          label="Client Work"
          title={
            <>
              Made for <em className="italic text-primary">clients</em>.
            </>
          }
          lead="Brand assets, print design, campaign visuals and layout systems — work made to do a job, and to look good doing it."
        />

        <div className="grid gap-10 md:grid-cols-3 md:gap-6">
          {clients.map((client, index) => {
            const note = clientNotes[index]
            return (
              <article key={client.src} data-reveal style={stagger(index, 80)} className="group">
                <div className="overflow-hidden border border-border bg-card">
                  <img
                    src={client.src}
                    alt={client.alt}
                    width={client.width}
                    height={client.height}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[5/7] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                  <h3 className="font-serif text-2xl leading-none md:text-3xl">{client.caption}</h3>
                  <span className="text-[10px] uppercase tracking-[0.28em] text-primary">
                    ◆ {note.org}
                  </span>
                </div>
                <p className="mt-3 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">
                  {note.desc}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
