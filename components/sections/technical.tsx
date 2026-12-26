import { SectionHead } from '@/components/section-head'
import { technical } from '@/lib/content'
import { stagger } from '@/lib/motion'

export function Technical() {
  return (
    <section id="technical" data-reel="14" data-reel-title="Technical" className="relative border-t border-border">
      <div className="mx-auto w-full max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <SectionHead
          reel="14"
          label="Technical Projects"
          title={
            <>
              Rehabilitation <em className="italic text-primary">Exoskeleton</em> Design.
            </>
          }
          lead={technical.desc}
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <div
              data-reveal
              className="border border-border bg-card/60 p-7 md:p-9 lg:sticky lg:top-28"
            >
              <p className="text-[10px] uppercase tracking-[0.35em] text-primary">
                {technical.eyebrow}
              </p>

              <dl className="mt-7">
                {technical.meta.map((item) => (
                  <div
                    key={item.label}
                    className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-border py-4 text-sm last:border-b-0"
                  >
                    <dt className="pt-0.5 text-[10px] uppercase tracking-[0.26em] text-muted-foreground">
                      {item.label}
                    </dt>
                    <dd className="text-foreground">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="space-y-10 lg:col-span-8">
            {technical.images.map((image, index) => (
              <figure key={image.src} data-reveal style={stagger(index, 80)}>
                <div className="overflow-hidden border border-border bg-card">
                  <img
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                    decoding="async"
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="mt-3 flex items-baseline justify-between gap-3 text-[10px] uppercase tracking-[0.26em] text-muted-foreground">
                  <span className="text-primary">
                    Plate {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-right">{image.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
