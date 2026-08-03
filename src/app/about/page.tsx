import { type Metadata } from 'next'

import { Container } from '@/components/Container'

// Placeholder. The origin arc is rewritten in the About ticket; the prior copy
// it builds on is vaulted at .wayfinder/assets/original-site-copy.md.

export const metadata: Metadata = {
  title: 'About',
}

export default function About() {
  return (
    <Container className="mt-16 sm:mt-24">
      <div className="max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl dark:text-neutral-100">
          About
        </h1>
      </div>
    </Container>
  )
}
