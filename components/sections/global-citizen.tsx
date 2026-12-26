import { RollingGallery } from '@/components/rolling-gallery'
import { SectionHead } from '@/components/section-head'
import { globalRoute, postcards } from '@/lib/content'

export function GlobalCitizen() {
  return (
    <section id="global" data-reel="05" data-reel-title="Global Citizen" className="relative border-t border-border">
      <div className="mx-auto w-full max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <SectionHead
          reel="05"
          label="Global Citizen"
          title={
            <>
              By birth: Indian. <em className="italic text-primary">By heart: global.</em>
            </>
          }
          lead="Eleven cities across Asia and Europe before the age of eighteen. Each one left a mark on how I draw, design and tell stories."
        />

        <div data-reveal className="border-y border-border py-8">
          <ol className="flex flex-wrap items-baseline gap-x-3 gap-y-2 font-serif text-xl leading-tight md:text-3xl">
            {globalRoute.map((stop, index) => (
              <li key={stop} className="flex items-baseline gap-3">
                <span className={index === 0 ? 'text-foreground' : 'text-muted-foreground'}>
                  {stop}
                </span>
                {index < globalRoute.length - 1 ? (
                  <span aria-hidden="true" className="text-base text-primary md:text-xl">
                    →
                  </span>
                ) : null}
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16 md:mt-20">
          <div
            data-reveal
            className="mb-8 flex flex-wrap items-baseline justify-between gap-4 text-[10px] uppercase tracking-[0.35em] text-muted-foreground"
          >
            <span className="text-primary">Postcards from the route</span>
            <span>Family archive</span>
          </div>

          <RollingGallery
            label="Postcards from the route — continuous photo reel"
            note="Rolling continuously — pause anytime"
            caption={`${postcards.length} frames · family archive`}
            items={postcards.map((postcard) => ({
              src: postcard.src,
              alt: postcard.alt,
              width: postcard.width,
              height: postcard.height,
              caption: postcard.caption,
            }))}
          />
        </div>
      </div>
    </section>
  )
}
