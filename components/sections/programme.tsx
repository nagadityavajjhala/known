import { ReelIndex } from '@/components/reel-index'
import { SectionHead } from '@/components/section-head'
import { programme } from '@/lib/content'

export function Programme() {
  return (
    <section id="reels" data-reel="02" data-reel-title="The Programme" className="relative">
      <div className="mx-auto w-full max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <SectionHead
          reel="02"
          label="The Programme"
          title={
            <>
              The <em className="italic text-primary">Programme</em>
            </>
          }
          lead="A direct index of the portfolio. Hover the rows on desktop for a quick visual preview."
        />
        <ReelIndex items={programme} />
      </div>
    </section>
  )
}
