import Link from 'next/link'
import Container from '@/components/Container'
import Header from '@/components/Header'
import Skills from '@/components/Skills'
import Timeline from '@/components/Timeline'
import { projects } from '@/lib/projects'

export default function Home() {
  return (
    <Container
      title="Garv nanwani - Tech Lead"
      description="Personal Portfolio of Garv nanwani"
    >
      <Header />
      <section
        aria-labelledby="projects"
        className="grid gap-8 border-t border-line py-14 md:grid-cols-[14rem_1fr] md:py-20"
      >
        <div>
          <h2
            id="projects"
            className="font-display text-3xl font-bold tracking-tight"
          >
            Projects
          </h2>
          <Link
            href="/projects"
            className="link mt-3 inline-block text-[0.95rem] text-muted hover:text-ink"
          >
            See all projects
          </Link>
        </div>
        <ul className="divide-y divide-line">
          {projects.slice(0, 3).map((project) => (
            <li key={project.title}>
              <a
                href={project.livelink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-1 py-5 first:pt-0 sm:flex-row sm:items-baseline sm:gap-8"
              >
                <span className="font-display text-xl font-semibold tracking-tight transition-colors group-hover:text-accent sm:w-44 sm:shrink-0">
                  {project.title}
                </span>
                <span className="font-serif text-lg leading-relaxed text-muted">
                  {project.description}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <Skills />
      <Timeline />
    </Container>
  )
}
