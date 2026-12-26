import { ReplayButton } from '@/components/replay-button'
import { site } from '@/lib/content'

export function SiteFooter() {
  return (
    <footer className="relative border-t border-border">
      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-5 px-5 py-8 pb-10 text-[10px] uppercase tracking-[0.28em] text-muted-foreground md:px-10 lg:flex-row lg:items-center lg:justify-between lg:pb-20">
        <p>© {site.year} Nag Aditya Vajjhala. All rights reserved.</p>

        <p className="flex flex-wrap gap-x-4 gap-y-2">
          <span>Bhubaneswar, India</span>
          <span aria-hidden="true">·</span>
          <span>IST (GMT+5:30)</span>
        </p>

        <div className="flex flex-wrap items-center gap-6">
          <ReplayButton />
          <a
            href="#top"
            className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground transition-colors hover:text-foreground"
          >
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
