import { SectionHead } from '@/components/section-head'
import { posters } from '@/lib/content'
import { stagger } from '@/lib/motion'

export function Posters() {
  return (
    <section id="posters" data-reel="11" data-reel-title="Movie Posters" className="relative border-t border-border">
      <div className="mx-auto w-full max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <SectionHead
          reel="11"
          label="Movie Posters"
          title={
            <>
              Now <em className="italic text-primary">showing</em>.
            </>
          }
          lead="Original poster reimaginings and editorial film studies — built around mood, typography, grain, and cinematic composition."
        />

        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-14">
          {posters.map((poster, index) => (
            <figure key={poster.src} data-reveal style={stagger(index, 70)} className="group">
              <div className="overflow-hidden border border-border bg-card">
                <img
                  src={poster.src}
                  alt={poster.alt}
                  width={poster.width}
                  height={poster.height}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                />
              </div>
              <figcaption className="mt-5">
                <p className="text-[10px] uppercase tracking-[0.3em] text-primary">
                  {String(index + 1).padStart(2, '0')} — {poster.kind}
                </p>
                <h3 className="mt-3 font-serif text-2xl leading-none md:text-3xl">{poster.title}</h3>
                <p className="mt-3 max-w-[30rem] text-pretty text-sm leading-relaxed text-muted-foreground">
                  {poster.desc}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
