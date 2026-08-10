import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { notFoundPage } from '@/content/not-found'

export default function NotFound() {
  return (
    <Container className="flex h-full items-center pt-16 sm:pt-32">
      <div className="flex flex-col items-center">
        <p className="font-mono text-label text-ink-faint">
          {notFoundPage.status}
        </p>
        <h1 className="mt-4 text-title text-ink">{notFoundPage.title}</h1>
        <p className="mt-4 text-ink-muted">{notFoundPage.message}</p>
        <Button href="/" variant="secondary" className="mt-4">
          {notFoundPage.action}
        </Button>
      </div>
    </Container>
  )
}
