import {
  Atom,
  AudioLines,
  Braces,
  Code2,
  Component,
  Database,
  FileCode,
  GitBranch,
  Github,
  Palette,
  ScanText,
  ShieldCheck,
  Sparkles,
  Tags,
  Wind,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { skillCategories, type SkillCategory } from "@/data/skills";

const categoryIcons: Record<SkillCategory["icon"], LucideIcon> = {
  code: Code2,
  wrench: Wrench,
  scan: ScanText,
  shield: ShieldCheck,
};

const itemIcons: Record<string, LucideIcon> = {
  HTML: FileCode,
  CSS: Palette,
  JavaScript: Braces,
  React: Atom,
  Git: GitBranch,
  GitHub: Github,
  "Visual Studio Code": Code2,
  Supabase: Database,
  "Tailwind CSS": Wind,
  "shadcn/ui": Component,
  "AI-assisted coding tools": Sparkles,
  CVAT: ScanText,
  "Label Studio": Tags,
  "Audio Annotation": AudioLines,
};

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="section-shell bg-background py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="03"
          title="Technical Expertise"
          id="skills-heading"
          description="Languages, tools and data practices I use to build software and work with structured data."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 sm:gap-6">
          {skillCategories.map((category, index) => {
            const CategoryIcon = categoryIcons[category.icon];
            return (
              <Reveal key={category.title} delay={index * 0.06}>
                <div className="h-full rounded-card border border-line bg-surface p-6 transition-colors duration-300 hover:border-line-hover sm:p-7">
                  <div className="flex items-start gap-4">
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-line bg-background-secondary text-muted">
                      <CategoryIcon className="size-[18px]" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold tracking-[-0.01em] text-foreground">
                        {category.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted-secondary">{category.description}</p>
                    </div>
                  </div>

                  <ul className="mt-6 divide-y divide-line border-t border-line">
                    {category.items.map((item) => {
                      const ItemIcon = itemIcons[item];
                      return (
                        <li key={item} className="flex items-center gap-3 py-3 text-[15px] text-foreground/90">
                          {ItemIcon ? (
                            <ItemIcon className="size-4 shrink-0 text-muted-secondary" aria-hidden="true" />
                          ) : (
                            <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent/80" />
                          )}
                          {item}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
