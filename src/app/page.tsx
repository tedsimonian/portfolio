import Link from 'next/link'

import { Container } from '@/components/Container'
import { HexBoard } from '@/components/HexBoard'
import { GitHubIcon, LinkedInIcon } from '@/components/SocialIcons'

// The board hero — the first of the five sections design-decisions.md §7 puts on
// this page. The impact strip, condensed timeline, featured case studies and the
// real contact block belong to the landing-page ticket; the link row below is a
// factual placeholder standing in for the last of those until then.
//
// Headline wording is settled in register but not in detail — the headline
// ticket still owns the final copy.

function SocialLink({
  icon: Icon,
  ...props
}: React.ComponentPropsWithoutRef<typeof Link> & {
  icon: React.ComponentType<{ className?: string }>
}) {
  return (
    <Link className="group -m-1 p-1" {...props}>
      <Icon className="h-6 w-6 fill-ink-muted transition-colors duration-(--duration-quick) ease-quest group-hover:fill-ink" />
    </Link>
  )
}

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <Container className="relative py-12 sm:py-20">
          <div className="flex flex-col items-center gap-14 lg:flex-row lg:justify-between lg:gap-10">
            <div className="max-w-xl animate-rise-in lg:flex-1">
              <p className="font-mono text-label text-accent uppercase">
                Ted Simonian &middot; Goyang, South Korea &middot; remote
              </p>
              <h1 className="mt-4 text-display text-ink">
                Full-stack engineer, AI agent wrangler, and professional casual
                gamer.
              </h1>
              <p className="mt-6 text-lead text-ink-muted">
                I spent the last two years leading plugin engineering across
                ten-plus platforms, and I build board games when nobody&rsquo;s
                watching.
              </p>
              <p className="mt-6 flex items-center gap-2 font-mono text-label text-ink-muted">
                <span
                  className="h-2 w-2 rounded-full bg-brand"
                  aria-hidden="true"
                />
                open to senior / staff roles
              </p>
            </div>

            <HexBoard />
          </div>
        </Container>
      </section>

      <section className="pb-16">
        <Container>
          <div className="flex flex-wrap items-center gap-6">
            <SocialLink
              href="https://github.com/tedsimonian"
              aria-label="Follow on GitHub"
              target="_blank"
              icon={GitHubIcon}
            />
            <SocialLink
              href="https://www.linkedin.com/in/ted-simonian-kordolia-51426465"
              aria-label="Follow on LinkedIn"
              target="_blank"
              icon={LinkedInIcon}
            />
            <a
              href="mailto:tedsimonian@gmail.com"
              className="text-small font-medium text-accent transition-colors duration-(--duration-quick) ease-quest hover:text-accent-hover"
            >
              tedsimonian@gmail.com
            </a>
            <a
              href="/ted-simonian-resume.pdf"
              className="text-small font-medium text-accent transition-colors duration-(--duration-quick) ease-quest hover:text-accent-hover"
            >
              Résumé
            </a>
          </div>
        </Container>
      </section>
    </>
  )
}
