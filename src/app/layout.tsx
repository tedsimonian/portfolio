import { type Metadata } from 'next'

import { Providers } from '@/app/providers'
import { Layout } from '@/components/Layout'
import { siteTitle } from '@/content'
import { homeMetadata, siteUrl } from '@/lib/site'
import { fontVariables } from '@/styles/fonts'

import '@/styles/tailwind.css'

// Two things at once, because Next's root metadata is both: the defaults every
// route inherits, and the home page's own card.
//
// The title is settled: Ted chose the wording on 4 Aug 2026, and `metadata.ts`
// in the content layer holds it along with why a crowded tab forced that shape.
// The description sits beside it there now, unchanged to the character, and its
// note explains why it names no place. The browser icon is settled too, and
// needs nothing here: `icon.svg`, `favicon.ico` and `apple-icon.png` sit beside
// this file and Next links them by convention.
//
// `metadataBase` is the one field that has to be here rather than in `site.ts`,
// and it is load-bearing. Without it Next resolves every social image URL
// relative, warns at build and ships a card whose picture nothing can fetch.
// Every other route assembles its card with `pageMetadata`, which is where the
// shape of one is described; `homeMetadata` is that same function called for
// `/`, so the site's own card is built the same way every page's is rather than
// being the one hand-written exception.
export const metadata: Metadata = {
  metadataBase: siteUrl,
  ...homeMetadata,
  // Last, and deliberately so: `homeMetadata` carries an undefined title, and
  // this is the object holding both the default and the template.
  title: siteTitle,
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
