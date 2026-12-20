import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { CommandPalette } from "@/components/portfolio/CommandPalette";
import { Hero } from "@/components/portfolio/Hero";
import { Experience } from "@/components/portfolio/Experience";
import { Projects } from "@/components/portfolio/Projects";
import { DesignShowcase } from "@/components/portfolio/DesignShowcase";
import { Skills } from "@/components/portfolio/Skills";
import { Education } from "@/components/portfolio/Education";
import { Achievements } from "@/components/portfolio/Achievements";
import { Blog } from "@/components/portfolio/Blog";
import { Contact } from "@/components/portfolio/Contact";
import { BuildBoard } from "@/components/portfolio/BuildBoard";
import { Footer } from "@/components/portfolio/Footer";

const title = "Bhumik Desai — Full Stack Developer & AI/ML Student";
const description =
  "Portfolio of Bhumik Desai, CSE (AI/ML) student at VSSUT Burla building full-stack MERN applications, IoT systems and AI-powered products.";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Bhumik Desai",
          jobTitle: "Full Stack Developer",
          description,
          alumniOf: "Veer Surendra Sai University of Technology (VSSUT), Burla",
          address: { "@type": "PostalAddress", addressRegion: "Odisha", addressCountry: "IN" },
        }),
      },
    ],
  }),
});

function Index() {
  const [commandOpen, setCommandOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <div className="opening-splash" aria-hidden="true">
        <div className="opening-splash__identity">
          <span className="opening-splash__mark">BD</span>
          <p className="opening-splash__name">Bhumik Desai</p>
          <div className="opening-splash__progress">
            <span />
          </div>
          <p className="opening-splash__label">PORTFOLIO / 2026</p>
        </div>
      </div>
      <Navbar onOpenCommand={() => setCommandOpen(true)} />
      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
      <main className="space-y-6 px-3 py-6 sm:space-y-8 sm:px-6 sm:py-8 lg:space-y-10">
        <Hero />
        <Experience />
        <Projects />
        <DesignShowcase />
        <Skills />
        <Education />
        <Achievements />
        <Blog />
        <Contact />
        <BuildBoard />
        <Footer />
      </main>
    </div>
  );
}
