
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Github,
  Layers3,
} from "lucide-react";

import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { isConfiguredLink } from "@/data/portfolio";
import type { projects } from "@/data/portfolio";
import { accentBg } from "./accents";
import { cn } from "@/lib/utils";

type Project = (typeof projects)[number];

export function ProjectCard({ project }: { project: Project }) {
  const hasGithub = isConfiguredLink(project.github);
  const hasDemo = isConfiguredLink(project.demo);

  return (
    <article className="group brut brut-hover flex h-full flex-col overflow-hidden rounded-3xl bg-card transition-all duration-300 hover:-translate-y-2">

      {/* PROJECT IMAGE */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b-4 border-border bg-muted">

        {project.previewImage ? (
          <img
            src={project.previewImage}
            alt={`${project.name} project screenshot`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div
            className={cn(
              "flex h-full w-full flex-col items-center justify-center gap-3",
              accentBg[project.accent]
            )}
          >
            <Layers3
              size={48}
              strokeWidth={1.5}
              className="text-foreground"
            />

            <span className="font-mono text-sm font-bold uppercase tracking-wider">
              {project.name}
            </span>
          </div>
        )}

        {/* CATEGORY BADGE */}
        <div className="absolute left-4 top-4">
          <span className="brut-sm rounded-full bg-card px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wide">
            {project.category}
          </span>
        </div>

        {/* OPEN PROJECT BUTTON */}
        <Link
          to="/projects/$projectSlug"
          params={{ projectSlug: project.slug }}
          aria-label={`View ${project.name}`}
          className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full border-2 border-border bg-card text-foreground shadow-[3px_3px_0px_0px_hsl(var(--border))] transition-transform hover:scale-110"
        >
          <ArrowUpRight size={20} strokeWidth={2.5} />
        </Link>
      </div>

      {/* ACCENT STRIP */}
      <div className={cn("h-2 w-full", accentBg[project.accent])} />

      {/* PROJECT CONTENT */}
      <div className="flex flex-1 flex-col p-6">

        {/* TITLE */}
        <h3 className="display-italic text-2xl font-bold leading-tight">
          {project.name}
        </h3>

        <p className="mt-2 text-sm font-medium leading-relaxed text-muted-foreground">
          {project.goal}
        </p>

        {/* TECHNOLOGIES */}
        <div className="mt-5">
          <p className="mb-3 font-mono text-[10px] font-extrabold uppercase tracking-widest text-muted-foreground">
            Tech Stack
          </p>

          <ul className="flex flex-wrap gap-2">
            {project.tech.slice(0, 5).map((tech) => (
              <li
                key={tech}
                className="brut-sm rounded-full bg-card px-3 py-1.5 font-mono text-[10px] font-bold"
              >
                {tech}
              </li>
            ))}

            {project.tech.length > 5 && (
              <li className="brut-sm rounded-full bg-muted px-3 py-1.5 font-mono text-[10px] font-bold">
                +{project.tech.length - 5} more
              </li>
            )}
          </ul>
        </div>

        {/* DESCRIPTION */}
        <p className="mt-5 border-t-4 border-border pt-4 text-sm font-medium leading-relaxed">
          {project.description}
        </p>

        {/* BUTTONS */}
        <div className="mt-auto flex flex-col gap-3 pt-6">

          <Button
            asChild
            className="brut-sm w-full rounded-full bg-mint text-xs font-extrabold uppercase text-foreground hover:bg-mint/90"
          >
            <Link
              to="/projects/$projectSlug"
              params={{ projectSlug: project.slug }}
            >
              View Project Details
              <ArrowRight size={16} />
            </Link>
          </Button>

          {(hasGithub || hasDemo) && (
            <div className="grid grid-cols-2 gap-3">

              {hasGithub && (
                <Button
                  asChild
                  variant="outline"
                  className="brut-sm rounded-full bg-card text-xs font-extrabold uppercase"
                >
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Github size={15} />
                    GitHub
                  </a>
                </Button>
              )}

              {hasDemo && (
                <Button
                  asChild
                  variant="outline"
                  className="brut-sm rounded-full bg-card text-xs font-extrabold uppercase"
                >
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ExternalLink size={15} />
                    Live Demo
                  </a>
                </Button>
              )}

            </div>
          )}
        </div>
      </div>
    </article>
  );
}
