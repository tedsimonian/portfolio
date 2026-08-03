import Link from 'next/link'

import { Container } from '@/components/Container'
import { GitHubIcon, LinkedInIcon } from '@/components/SocialIcons'

// Deliberately plain placeholder. The hex board hero, impact strip and featured
// case studies land in the landing-page ticket; the wording of the headline is
// still open in the headline ticket, so nothing here asserts more than fact.

function SocialLink({
  icon: Icon,
  ...props
}: React.ComponentPropsWithoutRef<typeof Link> & {
  icon: React.ComponentType<{ className?: string }>
}) {
  return (
    <Link className="group -m-1 p-1" {...props}>
      <Icon className="h-6 w-6 fill-neutral-500 transition group-hover:fill-neutral-900 dark:fill-neutral-400 dark:group-hover:fill-neutral-100" />
    </Link>
  )
}

export default function Home() {
  return (
    <Container className="mt-16 sm:mt-24">
      <div className="max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl dark:text-neutral-100">
          Ted Simonian
        </h1>
        <p className="mt-6 text-base text-neutral-600 dark:text-neutral-400">
          Full-stack engineer and technical lead, based in Goyang, South Korea,
          working remotely.
        </p>
        <div className="mt-6 flex items-center gap-6">
          <SocialLink
            href="https://github.com/tedsimonian"
            aria-label="Follow on GitHub"
            target="_blank"
            icon={GitHubIcon}
          />
          <SocialLink
            href="https://www.linkedin.com/in/ted-simonian-kordolia-51426465"
            aria-label="Follow on LinkedIn"
            target="_blank"
            icon={LinkedInIcon}
          />
          <a
            href="mailto:tedsimonian@gmail.com"
            className="text-sm font-medium text-neutral-600 transition hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
          >
            tedsimonian@gmail.com
          </a>
          <a
            href="/ted-simonian-resume.pdf"
            className="text-sm font-medium text-neutral-600 transition hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
          >
            Résumé
          </a>
        </div>
      </div>
    </Container>
  )
}
