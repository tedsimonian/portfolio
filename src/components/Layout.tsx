import { BookingWidget } from '@/components/BookingWidget'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'

/**
 * The shell every route renders inside.
 *
 * `BookingWidget` renders nothing here and appends its own floating button to
 * the body, which is why it sits outside `main` rather than inside it: it is
 * not part of the page's content, and a reader tabbing through `main` should
 * not meet it in the middle of one. Mounting it here rather than per route is
 * what stops a route change tearing it down and re-fetching Cal's script.
 */
export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full w-full flex-col">
      <Header />
      <main className="flex-auto">{children}</main>
      <Footer />
      <BookingWidget />
    </div>
  )
}
