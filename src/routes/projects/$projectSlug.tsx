import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/portfolio/Footer";
import { accentBg } from "@/components/portfolio/accents";
import { isConfiguredLink, projects } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const siteUrl = "https://modern-retro-dev.lovable.app";

export const Route = createFileRoute("/projects/$projectSlug")({
  component: ProjectDetailPage,
  head: ({ params }) => {
    const project = projects.find((item) => item.slug === params.projectSlug);
    const title = project
      ? `${project.name} — Bhumik Desai`
      : "Project not found — Bhumik Desai";
    const description = project?.description ?? "Project details from Bhumik Desai's portfolio.";
    const url = `${siteUrl}/projects/${encodeURIComponent(params.projectSlug)}`;

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
});

function ProjectDetailPage() {
  const { projectSlug } = Route.useParams();
  const projectIndex = projects.findIndex((item) => item.slug === projectSlug);
  const project = projects[projectIndex];

  if (!project) {
    return (
      <main className="grid min-h-screen place-items-center bg-background p-6">
        <div className="text-center">
          <h1 className="display-italic text-4xl">Project not found</h1>
          <Button asChild className="mt-6 rounded-full">
            <Link to="/">Back to portfolio</Link>
          </Button>
        </div>
      </main>
    );
  }

  const previousProject = projectIndex > 0 ? projects[projectIndex - 1] : undefined;
  const nextProject =
    projectIndex >= 0 && projectIndex < projects.length - 1
      ? projects[projectIndex + 1]
      : undefined;
  const projectLinks = [
    { label: "GitHub repository", href: project.github, Icon: Github },
    { label: "Live project", href: project.demo, Icon: ExternalLink },
  ].filter(({ href }) => isConfiguredLink(href));

  return (
    <div className="min-h-screen bg-background">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-6">
        <Link to="/" className="display-italic text-xl uppercase sm:text-2xl">
          Bhumik.dev
        </Link>
        <Button asChild size="sm" variant="outline" className="brut-sm rounded-full bg-card">
          <Link to="/" hash="projects">
            <ArrowLeft aria-hidden="true" />
            All projects
          </Link>
        </Button>
      </header>

      <main className="mx-auto w-full max-w-7xl space-y-6 px-4 pb-8 sm:px-6">
        <article className="brut-lg overflow-hidden rounded-4xl bg-card">
          <div className={cn("h-4 w-full", accentBg[project.accent])} />
          <div className="p-6 sm:p-9 lg:p-12">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="brut-sm rounded-full bg-bubblegum px-3 py-1 text-xs font-extrabold uppercase">
                {project.category}
              </p>
              <p className="font-mono text-xs font-bold uppercase opacity-60">
                Project {String(projectIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
              </p>
            </div>

            <h1 className="display-italic mt-6 max-w-4xl text-4xl leading-tight sm:text-5xl lg:text-6xl">
              {project.name}
            </h1>
            <p className="mt-5 max-w-3xl text-base font-medium leading-relaxed sm:text-lg">
              {project.description}
            </p>

            <div className="mt-10 grid gap-8 border-t-4 border-border pt-7 md:grid-cols-2">
              <section aria-labelledby="project-goal">
                <p className="font-mono text-xs font-bold uppercase opacity-60">01 / Goal</p>
                <h2 id="project-goal" className="display-italic mt-2 text-2xl">
                  What it sets out to do
                </h2>
                <p className="mt-3 max-w-xl text-sm font-medium leading-relaxed sm:text-base">
                  {project.goal}
                </p>
              </section>
              <section aria-labelledby="project-role">
                <p className="font-mono text-xs font-bold uppercase opacity-60">02 / Role</p>
                <h2 id="project-role" className="display-italic mt-2 text-2xl">
                  My contribution
                </h2>
                <p className="mt-3 text-sm font-bold leading-relaxed sm:text-base">
                  {project.role}
                </p>
              </section>
            </div>

            <section className="mt-10 border-t-4 border-border pt-7" aria-labelledby="project-tech">
              <p className="font-mono text-xs font-bold uppercase opacity-60">03 / Technologies</p>
              <h2 id="project-tech" className="display-italic mt-2 text-2xl">
                Built with
              </h2>
              <ul className="mt-4 flex flex-wrap gap-3">
                {project.tech.map((technology) => (
                  <li
                    key={technology}
                    className="brut-sm rounded-full bg-mint px-3 py-1.5 text-sm font-bold"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-10 border-t-4 border-border pt-7" aria-labelledby="project-links">
              <p className="font-mono text-xs font-bold uppercase opacity-60">04 / Links</p>
              <h2 id="project-links" className="display-italic mt-2 text-2xl">
                Explore the work
              </h2>
              {projectLinks.length > 0 ? (
                <div className="mt-4 flex flex-wrap gap-3">
                  {projectLinks.map(({ label, href, Icon }) => (
                    <Button key={label} asChild className="brut-sm rounded-full bg-lemon text-foreground">
                      <a href={href} target="_blank" rel="noreferrer">
                        <Icon aria-hidden="true" />
                        {label}
                      </a>
                    </Button>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-sm font-medium opacity-70">Public project links are not listed yet.</p>
              )}
            </section>
          </div>
        </article>

        {previousProject || nextProject ? (
          <nav aria-label="Other projects" className="grid gap-4 sm:grid-cols-2">
            {previousProject ? (
              <Button asChild variant="outline" className="brut-sm h-auto justify-start rounded-2xl bg-card px-4 py-4 text-left">
                <Link to="/projects/$projectSlug" params={{ projectSlug: previousProject.slug }}>
                  <ArrowLeft aria-hidden="true" />
                  <span>
                    <span className="block font-mono text-[10px] uppercase opacity-60">Previous project</span>
                    <span className="mt-1 block whitespace-normal">{previousProject.name}</span>
                  </span>
                </Link>
              </Button>
            ) : <span />}
            {nextProject ? (
              <Button asChild variant="outline" className="brut-sm h-auto justify-end rounded-2xl bg-card px-4 py-4 text-right">
                <Link to="/projects/$projectSlug" params={{ projectSlug: nextProject.slug }}>
                  <span>
                    <span className="block font-mono text-[10px] uppercase opacity-60">Next project</span>
                    <span className="mt-1 block whitespace-normal">{nextProject.name}</span>
                  </span>
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            ) : null}
          </nav>
        ) : null}
      </main>
      <div className="px-4 pb-6 sm:px-6">
        <Footer />
      </div>
    </div>
  );
}