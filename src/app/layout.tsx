import { type Metadata } from 'next'

import { Providers } from '@/app/providers'
import { Layout } from '@/components/Layout'
import { profile } from '@/content'
import { fontVariables } from '@/styles/fonts'

import '@/styles/tailwind.css'

// Placeholder metadata — factual only. Titles, descriptions, OG images, sitemap
// and favicon are owned by the metadata ticket.
//
// The name and the location are read from the content module rather than typed
// here, so design-decisions.md §21's corrections have exactly one home. The
// wording around them is still placeholder and still that ticket's to settle.
export const metadata: Metadata = {
  title: {
    template: `%s - ${profile.name}`,
    default: `${profile.name} - Full-stack engineer and technical lead`,
  },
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
