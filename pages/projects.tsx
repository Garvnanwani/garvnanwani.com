import Container from '@/components/Container'
import PageHeader from '@/components/PageHeader'
import ProjectCard from '@/components/ProjectCard'
import { projects } from '@/lib/projects'

export default function Projects() {
  return (
    <Container
      title="Projects - Garv nanwani"
      description="Projects build by Garv nanwani ranking between various technologies."
    >
      <PageHeader title="Projects" />
      <div>
        {projects.map((project, i) => (
          <ProjectCard key={project.title} index={i} {...project} />
        ))}
      </div>
    </Container>
  )
}
