import { site } from '@/lib/content'
import { stagger } from '@/lib/motion'

const socials = [
  { label: 'LinkedIn / iamnag', href: site.links.linkedin },
  { label: 'Instagram', href: site.links.instagram },
  { label: 'Medium / Adixmp', href: site.links.medium },
  { label: 'Open Vara', href: site.links.vara },
]

export function Contact() {
  return (
    <section
      id="contact"
      data-reel="15"
      data-reel-title="End Credits"
      className="relative overflow-hidden border-t border-border"
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 py-28 text-center md:px-10 md:py-40">
        <p data-reveal className="text-[10px] uppercase tracking-[0.4em] text-primary">
          Reel 15 — End Credits
        </p>
        <p
          data-reveal
          style={stagger(0, 0, 60)}
          className="mt-6 text-[10px] uppercase tracking-[0.4em] text-muted-foreground"
        >
          Available for commissions &amp; collaborations
        </p>

        <h2
          data-reveal
          style={stagger(0, 0, 120)}
          className="mx-auto mt-6 max-w-5xl text-balance font-serif text-[clamp(2.8rem,9vw,8.5rem)] leading-[0.9] tracking-[-0.02em]"
        >
          {"Let's create "}
          <em className="italic text-primary">something beautiful.</em>
        </h2>

        <div
          data-reveal
          style={stagger(0, 0, 200)}
          className="mt-11 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-3 bg-primary px-7 py-4 text-[11px] uppercase tracking-[0.24em] text-primary-foreground transition-colors hover:bg-foreground hover:text-background"
          >
            {site.email}
          </a>
          <a
            href={site.phoneHref}
            className="inline-flex items-center gap-3 border border-border px-7 py-4 text-[11px] uppercase tracking-[0.24em] text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            {site.phone}
          </a>
        </div>

        <ul
          data-reveal
          style={stagger(0, 0, 260)}
          className="mx-auto mt-14 flex max-w-3xl flex-wrap items-center justify-center gap-x-8 gap-y-4 border-t border-border pt-8 text-[11px] uppercase tracking-[0.26em]"
        >
          {socials.map((social) => (
            <li key={social.href}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                {social.label} <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>

        <div
          data-reveal
          style={stagger(0, 0, 320)}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href={site.cv}
            download={site.cvFilename}
            className="inline-flex items-center gap-3 border border-primary px-7 py-4 text-[11px] uppercase tracking-[0.26em] text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Download CV <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  )
}
