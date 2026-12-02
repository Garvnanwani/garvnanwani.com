import Image from 'next/image'
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa'
import type { Project } from '@/lib/types'

const ProjectCard = ({
  index: i,
  title,
  description,
  image,
  tech,
  githublink,
  livelink
}: Project & { index: number }) => {
  return (
    <article className="group grid items-center gap-6 border-t border-line py-10 md:grid-cols-12 md:gap-10 md:py-14">
      <div
        className={`block overflow-hidden rounded-2xl border border-line bg-surface md:col-span-7 ${
          i % 2 !== 0 ? 'md:order-last' : ''
        }`}
      >
        <Image
          width={1200}
          height={660}
          src={image}
          alt=""
          sizes="(min-width: 1152px) 640px, (min-width: 768px) 58vw, 100vw"
          priority={i === 0}
          className="aspect-[1200/660] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
        />
      </div>
      <div className="md:col-span-5">
        <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
          {title}
        </h2>
        <p className="mt-4 font-serif text-lg leading-relaxed text-muted">
          {description}
        </p>
        <h3 className="sr-only">Tech Stack</h3>
        <ul className="mt-5 flex flex-wrap gap-2">
          {tech.map((item) => (
            <li
              key={item}
              className="rounded-full border border-line px-3 py-1 text-sm text-muted"
            >
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-7 flex gap-6 text-[0.95rem] font-medium">
          <a
            href={livelink}
            target="_blank"
            rel="noopener noreferrer"
            className="link inline-flex items-center gap-2"
          >
            <FaExternalLinkAlt
              aria-hidden
              className="h-3.5 w-3.5 text-accent"
            />
            Live site
          </a>
          <a
            href={githublink}
            target="_blank"
            rel="noopener noreferrer"
            className="link inline-flex items-center gap-2"
          >
            <FaGithub aria-hidden className="h-4 w-4 text-accent" />
            Source
          </a>
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
