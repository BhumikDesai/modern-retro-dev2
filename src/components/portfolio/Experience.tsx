
import { Briefcase, ExternalLink, FileBadge } from "lucide-react";
import { experience } from "@/data/portfolio";
import { accentBg } from "./accents";
import { Section } from "./Section";
import { cn } from "@/lib/utils";

export function Experience() {
  return (
    <Section
      id="experience"
      title="Experience"
      pill="lemon"
      bg="mint"
      subtitle="Internships, club leadership and hands-on work that shaped how I build software."
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {experience.map((job) => (
          <article
            key={job.role}
            className="brut brut-hover flex flex-col overflow-hidden rounded-3xl bg-card"
          >
            <div className={cn("h-3 w-full", accentBg[job.accent])} />

            <div className="flex flex-1 flex-col p-6">
              <div className="flex min-w-0 items-start gap-3">

                {/* Small yellow circular logo */}
                <div className="brut-sm grid h-14 w-14 shrink-0 place-items-center rounded-full bg-lemon p-2">
                  {job.image ? (
                    <img
                      src={job.image}
                      alt={`${job.org} logo`}
                      loading="lazy"
                      className="h-full w-full rounded-full object-contain"
                    />
                  ) : (
                    <Briefcase size={24} strokeWidth={2.5} />
                  )}
                </div>

                {/* Role and Organization */}
                <div className="min-w-0 pt-1">
                  <h3 className="display-italic text-xl leading-tight">
                    {job.role}
                  </h3>

                  <p className="mt-1 font-mono text-xs font-bold uppercase opacity-70">
                    {job.org}
                  </p>
                </div>
              </div>

              {/* Duration */}
              <p className="brut-sm mt-4 inline-block self-start rounded-full bg-lemon px-3 py-1 font-mono text-[11px] font-bold uppercase">
                {job.duration}
              </p>

              {/* Description */}
              <p className="mt-4 text-sm font-medium leading-relaxed">
                {job.description}
              </p>

              {/* Skills */}
              <ul className="mt-5 flex flex-wrap gap-2 border-t-4 border-border pt-4">
                {job.skills.map((skill) => (
                  <li
                    key={skill}
                    className="brut-sm rounded-full bg-card px-3 py-1 text-xs font-bold transition-transform hover:-translate-y-0.5"
                  >
                    {skill}
                  </li>
                ))}
              </ul>

              {/* Certificate */}
              {job.certificate && (
                <div className="mt-auto pt-6">
                  <a
                    href={job.certificate}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brut-sm inline-flex w-full items-center justify-center gap-2 rounded-full bg-lemon px-4 py-3 text-xs font-extrabold uppercase text-foreground transition-transform hover:-translate-y-1"
                  >
                    <FileBadge size={16} />
                    View Certificate
                    <ExternalLink size={15} />
                  </a>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
