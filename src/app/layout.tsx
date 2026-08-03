import { type Metadata } from 'next'

import { Providers } from '@/app/providers'
import { Layout } from '@/components/Layout'
import { fontVariables } from '@/styles/fonts'

import '@/styles/tailwind.css'

// Placeholder metadata — factual only. Titles, descriptions, OG images, sitemap
// and favicon are owned by the metadata ticket.
export const metadata: Metadata = {
  title: {
    template: '%s - Ted Simonian',
    default: 'Ted Simonian - Full-stack engineer and technical lead',
  },
  description:
    'Ted Simonian is a full-stack engineer and technical lead based in Goyang, South Korea, working remotely.',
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
