import { type Metadata } from 'next'
import Image from 'next/image'

import { Container } from '@/components/Container'
import {
  type ContactLink,
  about,
  education,
  formatYearRange,
  profile,
  routeDescriptions,
} from '@/content'
import { pageMetadata } from '@/lib/site'
import portrait from '@/images/ted-portrait.png'

/**
 * The origin arc, landing in the present — design-decisions.md §17.
 *
 * Every word, every date and the demo's URL come from `@/content/about` and
 * `@/content/roles`; this file arranges them and writes no sentence of its own.
 * That is the content layer's rule, and this is the page it exists for: an
 * About page is where a stale fact or a retyped credential hides best.
 *
 * There is deliberately no place name on it. Ted expects to move, so the page
 * is agnostic about where he lives — `about.ts` has the note. No page names a
 * current place now: issue #35 removed the last two and deleted the field.
 *
 * The portrait is hex-clipped and glowing rather than framed, because it is the
 * same portrait at the centre of the board on the landing page — the magenta it
 * is cut from *is* `brand` (§14), so the one photo on the site is in-palette in
 * both modes. It carries `drop-shadow-hex-glow` rather than `shadow-hex-glow`:
 * a clip-path clips a box-shadow away, so the glow has to be a filter on an
 * unclipped parent. It does not pulse. The board's centre tile already does
 * that, and a second pulsing thing next to a page of reading is noise.
 */

export const metadata: Metadata = pageMetadata({
  path: '/about',
  title: about.title,
  description: routeDescriptions.about,
})

/**
 * `mailto:` hands off to a mail client, so a new tab for it only leaves an
 * empty one behind. Everything else that leaves the site — the two profiles and
 * the résumé PDF — opens alongside the page rather than replacing it.
 */
const SAME_TAB_SCHEME = 'mailto:'

function opensInNewTab(link: ContactLink): boolean {
  return link.external && !link.href.startsWith(SAME_TAB_SCHEME)
}

function RailHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-mono text-label text-ink-faint uppercase">
      {children}
    </h2>
  )
}

export default function About() {
  return (
    <Container className="mt-16 sm:mt-24">
      {/* Three blocks, three columns. The prose is `lg:order-first`, so it is
          placed before the portrait and takes the first two columns across both
          rows, which leaves the portrait above the rail in the third. On one
          column the DOM order stands: portrait, prose, then the rail. */}
      <div className="grid grid-cols-1 gap-y-14 lg:grid-cols-3 lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-12">
        <div className="lg:pt-2">
          <div className="mx-auto w-full max-w-60 drop-shadow-hex-glow sm:max-w-xs lg:mx-0 lg:max-w-none">
            <div className="hex-tile bg-obsidian-900">
              <Image
                src={portrait}
                alt={about.portraitAlt}
                priority
                sizes="(max-width: 640px) 15rem, (max-width: 1024px) 20rem, 19rem"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="max-w-2xl lg:order-first lg:col-span-2 lg:row-span-2">
          <h1 className="text-title text-ink">{about.heading}</h1>

          <div className="mt-8 space-y-6">
            <p className="text-lead text-ink-muted">{about.lead}</p>

            {about.body.map((paragraph) => (
              <p key={paragraph} className="text-body text-ink-muted">
                {paragraph}
              </p>
            ))}

            {/* The close. Its one link is the Wildermarch demo, whose href is
                the content module's — §21 allows the live demo and forbids the
                repository, so the page never assembles a URL of its own. */}
            <p className="text-body text-ink-muted">
              {about.closer.before}
              <a
                href={about.closer.linkHref}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-accent transition-colors duration-(--duration-quick) ease-quest hover:text-accent-hover"
              >
                {about.closer.linkLabel}
              </a>
              {about.closer.after}
            </p>
          </div>
        </div>

        <div className="space-y-10">
          <section>
            <RailHeading>{about.educationHeading}</RailHeading>
            <ul className="mt-4 space-y-4">
              {education.map((entry) => (
                <li key={entry.institution}>
                  <p className="text-small font-medium text-ink">
                    {entry.institution}
                  </p>
                  <p className="text-small text-ink-muted">
                    {entry.qualification}
                  </p>
                  <p className="mt-1 font-mono tnum text-micro text-ink-faint">
                    {formatYearRange(entry.period.start, entry.period.end)}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <RailHeading>{about.contactHeading}</RailHeading>
            <ul className="mt-4 space-y-3">
              {profile.links.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    {...(opensInNewTab(link)
                      ? { target: '_blank', rel: 'noreferrer' }
                      : {})}
                    className="text-small font-medium text-accent transition-colors duration-(--duration-quick) ease-quest hover:text-accent-hover"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </Container>
  )
}
