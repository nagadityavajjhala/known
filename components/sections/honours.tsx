import { SectionHead } from '@/components/section-head'
import { honours } from '@/lib/content'
import { stagger } from '@/lib/motion'

export function Honours() {
  return (
    <section id="honours" data-reel="06" data-reel-title="Honours" className="relative border-t border-border">
      <div className="mx-auto w-full max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <SectionHead
          reel="06"
          label="Honours & Laurels"
          title={
            <>
              A ledger of <em className="italic text-primary">laurels</em>.
            </>
          }
          lead="Awards, medals, stages and studios — everything that shaped the practice outside the frame."
        />

        <ol className="border-t border-border">
          {honours.map((honour, index) => (
            <li
              key={`${honour.year}-${honour.title}`}
              data-reveal
              style={stagger(index, 40)}
              className="group grid gap-3 border-b border-border py-6 md:grid-cols-12 md:items-baseline md:gap-8 md:py-7"
            >
              <span className="text-[11px] uppercase tracking-[0.24em] text-primary md:col-span-2">
                {honour.year}
              </span>
              <div className="md:col-span-7">
                <h3 className="text-balance font-serif text-xl leading-tight md:text-2xl">
                  {honour.title}
                </h3>
                <p className="mt-2 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground">
                  {honour.detail}
                </p>
              </div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground md:col-span-3 md:text-right">
                {honour.category}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
