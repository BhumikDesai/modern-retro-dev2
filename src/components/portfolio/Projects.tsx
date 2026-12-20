
import { projects } from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";
import { Section } from "./Section";

export function Projects() {
  return (
    <Section
      id="projects"
      title="Featured Projects"
      pill="mint"
      bg="lemon"
      subtitle="A collection of applications, AI-powered products and technology solutions I've worked on."
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
          />
        ))}
      </div>
    </Section>
  );
}
