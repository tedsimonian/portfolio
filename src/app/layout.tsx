import { type Metadata } from 'next'

import { Providers } from '@/app/providers'
import { Layout } from '@/components/Layout'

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
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="flex min-h-full bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
        <Providers>
          <Layout>{children}</Layout>
        </Providers>
      </body>
    </html>
  )
}
