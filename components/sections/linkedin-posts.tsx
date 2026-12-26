import { LinkedinPostGrid } from '@/components/linkedin-post-grid'
import { SectionHead } from '@/components/section-head'
import { linkedinPosts, site } from '@/lib/content'

export function LinkedinPosts() {
  if (linkedinPosts.length === 0) return null

  return (
    <section
      id="dispatches"
      data-reel="07"
      data-reel-title="From LinkedIn"
      className="relative border-t border-border"
    >
      <div className="mx-auto w-full max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <SectionHead
          reel="07"
          label="From LinkedIn"
          title={
            <>
              Dispatches from the <em className="italic text-primary">feed</em>.
            </>
          }
          lead="Three posts from LinkedIn — an award, an investiture, a graduation — reproduced in full so you can read them right here."
        />

        <LinkedinPostGrid posts={linkedinPosts} />

        <p className="mt-8 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          More notes and works in progress on{' '}
          <a
            href={site.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline-offset-4 hover:underline"
          >
            LinkedIn / iamnag
          </a>
        </p>
      </div>
    </section>
  )
}
