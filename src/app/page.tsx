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
      <Icon className="fill-ink-muted group-hover:fill-ink ease-quest h-6 w-6 transition-colors duration-(--duration-quick)" />
    </Link>
  )
}

export default function Home() {
  return (
    <Container className="mt-16 sm:mt-24">
      <div className="max-w-2xl">
        <h1 className="text-title text-ink">
          Ted Simonian
        </h1>
        <p className="text-lead text-ink-muted mt-6">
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
            className="text-small text-accent hover:text-accent-hover ease-quest font-medium transition-colors duration-(--duration-quick)"
          >
            tedsimonian@gmail.com
          </a>
          <a
            href="/ted-simonian-resume.pdf"
            className="text-small text-accent hover:text-accent-hover ease-quest font-medium transition-colors duration-(--duration-quick)"
          >
            Résumé
          </a>
        </div>
      </div>
    </Container>
  )
}
