import { Atmosphere } from '@/components/atmosphere'
import { OpeningReel } from '@/components/opening-reel'
import { ReelHud } from '@/components/reel-hud'
import { RevealObserver } from '@/components/reveal-observer'
import { SiteHeader } from '@/components/site-header'
import { Ticker } from '@/components/ticker'
import { About } from '@/components/sections/about'
import { ClientWork } from '@/components/sections/client-work'
import { Contact } from '@/components/sections/contact'
import { Education } from '@/components/sections/education'
import { Exhibition } from '@/components/sections/exhibition'
import { Experience } from '@/components/sections/experience'
import { GlobalCitizen } from '@/components/sections/global-citizen'
import { Hero } from '@/components/sections/hero'
import { Honours } from '@/components/sections/honours'
import { LinkedinPosts } from '@/components/sections/linkedin-posts'
import { Posters } from '@/components/sections/posters'
import { Programme } from '@/components/sections/programme'
import { SiteFooter } from '@/components/sections/site-footer'
import { Technical } from '@/components/sections/technical'
import { Worlds } from '@/components/sections/worlds'
import { Writing } from '@/components/sections/writing'
import { site, tickerItems } from '@/lib/content'

export default function Page() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-5 focus:top-5 focus:z-[400] focus:bg-primary focus:px-4 focus:py-3 focus:text-[11px] focus:uppercase focus:tracking-[0.3em] focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <OpeningReel />
      <Atmosphere />
      <RevealObserver />
      <SiteHeader />
      <ReelHud />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 rotate-180 text-[10px] uppercase tracking-[0.45em] text-muted-foreground/60 [writing-mode:vertical-rl] 2xl:block"
      >
        {site.name} · Portfolio {site.year} · 35mm
      </div>

      <main id="main" tabIndex={-1} className="relative outline-none">
        <Hero />
        <Ticker items={tickerItems} />
        <Programme />
        <About />
        <Education />
        <GlobalCitizen />
        <Honours />
        <LinkedinPosts />
        <Experience />
        <Exhibition />
        <ClientWork />
        <Posters />
        <Worlds />
        <Writing />
        <Technical />
        <Contact />
        <SiteFooter />
      </main>
    </>
  )
}
