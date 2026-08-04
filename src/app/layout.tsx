import { type Metadata } from 'next'

import { Providers } from '@/app/providers'
import { Layout } from '@/components/Layout'
import { profile, siteTitle } from '@/content'
import { fontVariables } from '@/styles/fonts'

import '@/styles/tailwind.css'

// The title is settled: Ted chose the wording on 4 Aug 2026, and `metadata.ts`
// in the content layer holds it along with why a crowded tab forced that shape.
// The browser icon is settled too, and needs nothing here — `icon.svg`,
// `favicon.ico` and `apple-icon.png` sit beside this file and Next links them
// by convention.
//
// **The description names no place**, as of issue #35, which took the place name
// out of this sentence and out of the hero eyebrow in one change — dropping it
// from only one leaves the site half-migrated, with a description silent about
// where he is above a page still printing it. The cost was accepted knowingly:
// the snippet loses its geography-qualified search terms, and a stale place name
// is worse than a missing one when the plan is to keep moving. "Working
// remotely" stays, because remote is how he works rather than where he is.
//
// Still open on #17: OG images, `sitemap.ts`, `robots.txt`, and per-route
// metadata beyond the title template.
export const metadata: Metadata = {
  title: siteTitle,
  description: `${profile.name} is a full-stack engineer and technical lead, working remotely.`,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`h-full antialiased ${fontVariables}`}
      // tailwind.css §7 sets `scroll-behavior: smooth`, which Next otherwise
      // suppresses for route transitions and warns about. The attribute is how
      // you say the smoothness was meant: `#career` and the case-study anchors
      // want it, and a page change is not a scroll.
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      {/* Ground and ink come from the base layer, which reads the mode tokens. */}
      <body className="flex min-h-full">
        <Providers>
          <Layout>{children}</Layout>
        </Providers>
      </body>
    </html>
  )
}
