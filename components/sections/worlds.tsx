import { SectionHead } from '@/components/section-head'
import { digitalWorlds, photography } from '@/lib/content'
import { stagger } from '@/lib/motion'

export function Worlds() {
  return (
    <section
      id="worlds"
      data-reel="12"
      data-reel-title="Digital Worlds"
      className="relative border-t border-border"
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <SectionHead
          reel="12"
          label="Photography & Digital Worlds"
          title={
            <>
              Photography &amp; <em className="italic text-primary">Digital Worlds</em>.
            </>
          }
          lead="Photographs from cities and faces, and environment studies imagined in Procreate."
        />

        <div className="grid gap-8 sm:grid-cols-3 sm:gap-5">
          {photography.map((item, index) => (
            <figure key={item.src} data-reveal style={stagger(index, 80)} className="group">
              <div className="overflow-hidden border border-border bg-card">
                <img
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between gap-3 text-[10px] uppercase tracking-[0.26em] text-muted-foreground">
                <span className="text-primary">Plate {String(index + 1).padStart(2, '0')}</span>
                <span className="text-right">{item.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-16 space-y-10 md:mt-20">
          {digitalWorlds.map((item, index) => (
            <figure key={item.src} data-reveal style={stagger(index, 80)}>
              <div className="overflow-hidden border border-border bg-card">
                <img
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between gap-3 text-[10px] uppercase tracking-[0.26em] text-muted-foreground">
                <span className="text-primary">
                  Plate {String(index + 4).padStart(2, '0')}
                </span>
                <span className="text-right">{item.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
