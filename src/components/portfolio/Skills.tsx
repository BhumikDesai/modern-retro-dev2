import { skills } from "@/data/portfolio";
import { SkillCard } from "./SkillCard";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section
      id="skills"
      title="Skills"
      pill="lemon"
      bg="bubblegum"
      subtitle="The stack I use to design, build, deploy and debug real applications."
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {skills.map((skill) => (
          <SkillCard key={skill.title} skill={skill} />
        ))}
      </div>
    </Section>
  );
}
