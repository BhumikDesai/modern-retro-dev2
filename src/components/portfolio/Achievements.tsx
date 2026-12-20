
import { Sparkles, ExternalLink } from "lucide-react";
import { achievements } from "@/data/portfolio";
import { accentBg } from "./accents";
import { Section } from "./Section";
import { cn } from "@/lib/utils";

export function Achievements() {
  return (
    <Section
      id="achievements"
      title="Highlights"
      pill="sky"
      bg="paper"
      subtitle="Achievements, recognitions and milestones I'm proud of."
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {achievements.map((a) => (
          <article
            key={a.title}
            className={cn(
              "brut brut-hover overflow-hidden rounded-3xl",
              accentBg[a.accent],
            )}
          >
            {/* Certificate / Achievement Image */}
            {a.image && (
              <div className="border-b-2 border-black bg-card p-3">
                <a
                  href={a.certificate || a.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${a.title} certificate or image`}
                >
                  <img
                    src={a.image}
                    alt={a.title}
                    loading="lazy"
                    className="h-48 w-full rounded-2xl object-contain transition-transform duration-300 hover:scale-[1.02]"
                  />
                </a>
              </div>
            )}

            {/* Achievement Details */}
            <div className="flex items-start gap-3 p-5">
              <span className="brut-sm grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-card">
                <Sparkles size={16} strokeWidth={2.5} />
              </span>

              <div className="min-w-0">
                <h3 className="text-sm font-extrabold leading-snug">
                  {a.title}
                </h3>

                {a.description && (
                  <p className="mt-2 text-xs font-medium leading-relaxed opacity-75">
                    {a.description}
                  </p>
                )}

                {a.certificate && (
                  <a
                    href={a.certificate}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="brut-sm brut-hover mt-4 inline-flex items-center gap-2 rounded-full bg-card px-3 py-2 text-xs font-extrabold"
                  >
                    View Certificate
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
