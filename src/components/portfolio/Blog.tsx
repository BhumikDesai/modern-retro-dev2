
import { ArrowRight, Clock3, BookOpen } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { blogPosts } from "@/data/portfolio";
import { accentBg } from "./accents";
import { Section } from "./Section";
import { cn } from "@/lib/utils";

type BlogPost = (typeof blogPosts)[number];

export function Blog() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <Section
      id="blog"
      title="Blog / Learning"
      pill="grape"
      bg="mint"
      subtitle="Notes from my projects, experiments, technical discoveries and journey as a developer."
    >
      {/* Blog Cards */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {blogPosts.map((post) => (
          <article
            key={post.title}
            className="brut brut-hover flex flex-col overflow-hidden rounded-3xl bg-card transition-transform"
          >
            {/* Accent Strip */}
            <div
              className={cn("h-3 w-full", accentBg[post.accent])}
            />

            <div className="flex flex-1 flex-col p-6">
              {/* Category */}
              <div className="mb-4 flex items-center gap-2">
                <span className="brut-sm grid h-9 w-9 place-items-center rounded-xl bg-lemon">
                  <BookOpen size={17} strokeWidth={2.5} />
                </span>

                <span className="font-mono text-xs font-bold uppercase tracking-wide text-muted-foreground">
                  Developer Journal
                </span>
              </div>

              {/* Title */}
              <h3 className="display-italic text-xl leading-tight sm:text-2xl">
                {post.title}
              </h3>

              {/* Excerpt */}
              <p className="mt-3 flex-1 text-sm font-medium leading-relaxed text-muted-foreground">
                {post.excerpt}
              </p>

              {/* Reading Time */}
              <div className="mt-5 flex items-center justify-between">
                <p className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-muted-foreground">
                  <Clock3 aria-hidden="true" size={14} />
                  {post.readingTime} min read
                </p>

                <span
                  className={cn(
                    "rounded-full px-3 py-1 font-mono text-xs font-bold uppercase",
                    accentBg[post.accent],
                  )}
                >
                  Article
                </span>
              </div>

              {/* Read Button */}
              <Button
                type="button"
                onClick={() => setSelectedPost(post)}
                className="brut-sm brut-press mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-lemon px-4 py-3 text-xs font-extrabold uppercase text-foreground"
              >
                Read Article
                <ArrowRight size={15} strokeWidth={3} />
              </Button>
            </div>
          </article>
        ))}
      </div>

      {/* Article Dialog */}
      <Dialog
        open={selectedPost !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedPost(null);
        }}
      >
        <DialogContent className="brut-lg max-h-[90dvh] w-[calc(100%-1.5rem)] max-w-3xl overflow-y-auto rounded-3xl bg-card p-0 text-card-foreground sm:w-[calc(100%-2rem)]">
          {selectedPost && (
            <article>
              {/* Accent Header */}
              <div
                className={cn(
                  "h-3 w-full",
                  accentBg[selectedPost.accent],
                )}
              />

              <div className="p-5 sm:p-8">
                {/* Article Header */}
                <header className="pr-8">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-lemon px-3 py-1 font-mono text-xs font-bold uppercase text-foreground">
                      Developer Journal
                    </span>

                    <span className="flex items-center gap-1.5 font-mono text-xs font-bold uppercase text-muted-foreground">
                      <Clock3 size={13} />
                      {selectedPost.readingTime} min read
                    </span>
                  </div>

                  <DialogHeader className="mt-5 text-left">
                    <DialogTitle className="display-italic text-2xl leading-tight sm:text-4xl">
                      {selectedPost.title}
                    </DialogTitle>

                    <DialogDescription className="mt-3 text-sm leading-relaxed sm:text-base">
                      {selectedPost.excerpt}
                    </DialogDescription>
                  </DialogHeader>
                </header>

                {/* Article Sections */}
                <div className="mt-8 space-y-8">
                  {selectedPost.sections.map((section, index) => (
                    <section
                      key={section.heading}
                      className="border-t-2 border-border/70 pt-5"
                    >
                      {/* Section Number */}
                      <p className="font-mono text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        {String(index + 1).padStart(2, "0")} / Learning Note
                      </p>

                      {/* Heading */}
                      <h3 className="display-italic mt-2 text-xl leading-tight sm:text-2xl">
                        {section.heading}
                      </h3>

                      {/* Paragraphs */}
                      <div className="mt-4 space-y-4">
                        {section.paragraphs.map((paragraph, paragraphIndex) => (
                          <p
                            key={`${section.heading}-${paragraphIndex}`}
                            className="text-sm font-medium leading-7 sm:text-base"
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>

                {/* Article Footer */}
                <div className="mt-10 border-t-2 border-border/70 pt-5">
                  <p className="font-mono text-xs font-bold uppercase text-muted-foreground">
                    End of Article / Keep Building
                  </p>

                  <Button
                    type="button"
                    onClick={() => setSelectedPost(null)}
                    className="brut-sm brut-press mt-4 rounded-full bg-lemon px-6 py-3 text-xs font-extrabold uppercase text-foreground"
                  >
                    Close Article
                  </Button>
                </div>
              </div>
            </article>
          )}
        </DialogContent>
      </Dialog>
    </Section>
  );
}
