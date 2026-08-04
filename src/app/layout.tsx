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
// **The description is deliberately untouched.** Issue #35 removes the place
// name from the hero eyebrow and from this sentence together, in one change,
// because dropping it from only one of them leaves the site half-migrated: a
// description that says nothing about where he is, above a page that still
// prints it. Not a leftover, and not this ticket's to take.
//
// Still open on #17: OG images, `sitemap.ts`, `robots.txt`, and per-route
// metadata beyond the title template.
export const metadata: Metadata = {
  title: siteTitle,
  description: `${profile.name} is a full-stack engineer and technical lead based in ${profile.location.display}, working remotely.`,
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
