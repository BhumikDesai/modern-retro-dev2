import { GraduationCap, BookOpen, MapPin } from "lucide-react";
import { education } from "@/data/portfolio";
import { Section } from "./Section";

export function Education() {
  return (
    <Section id="education" title="Education" pill="bubblegum" bg="sky">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <article className="brut brut-hover rounded-3xl bg-card p-6 sm:p-8">
          <span className="brut-sm grid h-12 w-12 place-items-center rounded-2xl bg-lemon">
            <GraduationCap size={22} strokeWidth={2.5} />
          </span>
          <h3 className="display-italic mt-5 text-2xl leading-tight sm:text-3xl">
            {education.institution}
          </h3>
          <p className="mt-3 text-base font-bold">{education.degree}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="brut-sm rounded-full bg-mint px-3 py-1 font-mono text-xs font-bold uppercase">
              {education.status}
            </span>
            <span className="brut-sm flex items-center gap-1 rounded-full bg-card px-3 py-1 font-mono text-xs font-bold uppercase">
              <MapPin size={13} strokeWidth={3} /> {education.location}
            </span>
          </div>
          <p className="mt-6 border-t-4 border-border pt-5 text-sm font-medium leading-relaxed">
            Specializing in Artificial Intelligence &amp; Machine Learning alongside core
            computer science fundamentals, with a heavy focus on building and shipping
            software.
          </p>
        </article>

        <article className="brut rounded-3xl bg-lemon p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="brut-sm grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-card">
              <BookOpen size={22} strokeWidth={2.5} />
            </span>
            <h3 className="display-italic text-2xl">Relevant Coursework</h3>
          </div>
          <ul className="mt-6 grid gap-3">
            {education.coursework.map((c, i) => (
              <li
                key={c}
                className="brut-sm flex items-center gap-3 rounded-2xl bg-card px-4 py-3 text-sm font-bold transition-transform duration-150 hover:-translate-x-1"
              >
                <span className="font-mono text-xs opacity-60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {c}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </Section>
  );
}
