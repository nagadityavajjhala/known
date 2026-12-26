import { SectionHead } from '@/components/section-head'
import { exhibition } from '@/lib/content'
import { stagger } from '@/lib/motion'
import { cn } from '@/lib/utils'

export function Exhibition() {
  return (
    <section id="exhibition" data-reel="09" data-reel-title="Exhibition" className="relative border-t border-border">
      <div className="mx-auto w-full max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <SectionHead
          reel="09"
          label="Exhibition"
          title={
            <>
              &ldquo;Power, Politics <em className="italic text-primary">&amp;</em> Emotion&rdquo;
            </>
          }
        />

        <div className="grid gap-10 border-t border-border pt-8 lg:grid-cols-12 lg:gap-8">
          <dl data-reveal className="space-y-5 lg:col-span-3">
            {exhibition.meta.map((item) => (
              <div key={item.label} className="border-b border-border pb-4">
                <dt className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  {item.label}
                </dt>
                <dd className="mt-2 text-sm text-foreground">{item.value}</dd>
              </div>
            ))}
          </dl>

          <div className="space-y-6 text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl lg:col-span-9">
            {exhibition.paragraphs.map((paragraph, index) => (
              <p key={paragraph.slice(0, 24)} data-reveal style={stagger(index, 80)}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div
          data-reveal
          className="mt-14 grid grid-cols-3 gap-6 border-y border-border py-8 md:py-10"
        >
          {exhibition.stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-serif text-[clamp(2.5rem,6vw,4.75rem)] leading-none text-foreground">
                {stat.value}
              </p>
              <p className="mt-3 text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 md:gap-5 lg:grid-cols-4">
          {exhibition.gallery.map((item, index) => {
            const wide = index >= 4
            return (
              <figure
                key={item.src}
                data-reveal
                style={stagger(index, 70)}
                className={wide ? 'col-span-2' : 'col-span-1'}
              >
                <div className="overflow-hidden border border-border bg-card">
                  <img
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    decoding="async"
                    className={cn(
                      'w-full object-cover transition-transform duration-700 hover:scale-[1.03]',
                      wide ? 'aspect-[4/3] lg:aspect-[16/10]' : 'aspect-[2/3]',
                    )}
                  />
                </div>
                <figcaption className="mt-3 flex items-baseline justify-between gap-3 text-[10px] uppercase tracking-[0.26em] text-muted-foreground">
                  <span className="text-primary">Plate {String(index + 1).padStart(2, '0')}</span>
                  <span className="text-right">{item.caption}</span>
                </figcaption>
              </figure>
            )
          })}
        </div>
      </div>
    </section>
  )
}
