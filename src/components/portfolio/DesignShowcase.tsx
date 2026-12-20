import { ArrowUpRight, Figma } from "lucide-react";
import { Button } from "@/components/ui/button";
import { designStudies } from "@/data/portfolio";
import { Section } from "./Section";

function getFigmaEmbedUrl(value: string | undefined) {
  if (!value) return undefined;

  try {
    const url = new URL(value);
    if (
      url.protocol !== "https:" ||
      (url.hostname !== "figma.com" && url.hostname !== "www.figma.com")
    ) {
      return undefined;
    }

    return `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(url.toString())}`;
  } catch {
    return undefined;
  }
}

export function DesignShowcase() {
  const studies = designStudies.flatMap((study) => {
    const embedUrl = getFigmaEmbedUrl(study.figmaUrl);
    if (!study.previewImage && !embedUrl) return [];
    return [{ ...study, embedUrl }];
  });

  if (studies.length === 0) return null;

  return (
    <Section
      id="design"
      title="UI/UX Design"
      pill="grape"
      bg="sky"
      subtitle="Interface explorations, prototypes, and visual systems shaped in Figma."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {studies.map((study) => (
          <article
            key={study.slug}
            className="brut brut-hover overflow-hidden rounded-3xl bg-card"
          >
            {study.embedUrl ? (
              <iframe
                title={`${study.title} Figma prototype`}
                src={study.embedUrl}
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="aspect-[16/10] w-full border-b-4 border-border bg-muted"
              />
            ) : study.previewImage ? (
              <img
                src={study.previewImage}
                alt={`${study.title} UI/UX design preview`}
                loading="lazy"
                className="aspect-[16/10] w-full border-b-4 border-border object-cover"
              />
            ) : null}
            <div className="p-5 sm:p-6">
              <h3 className="display-italic text-xl uppercase sm:text-2xl">{study.title}</h3>
              <p className="mt-3 text-sm font-medium leading-relaxed">{study.description}</p>
              {study.embedUrl && study.figmaUrl ? (
                <Button asChild className="brut-sm mt-5 rounded-full bg-lemon text-xs font-extrabold uppercase">
                  <a href={study.figmaUrl} target="_blank" rel="noreferrer">
                    <Figma aria-hidden="true" />
                    Open in Figma
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </Button>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}