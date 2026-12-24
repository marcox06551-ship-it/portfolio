import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { aboutParagraphs, personalFacts } from "@/data/personal";

export function About() {
  const [lead, ...rest] = aboutParagraphs;

  return (
    <section id="about" aria-labelledby="about-heading" className="section-shell bg-background py-24 sm:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading eyebrow="01" title="About Me" id="about-heading" />
            </div>
          </div>

          <div className="lg:col-span-8">
            <Reveal>
              <p className="font-display text-[clamp(1.3rem,2.4vw,1.75rem)] leading-[1.45] font-medium tracking-[-0.015em] text-foreground">
                {lead}
              </p>
            </Reveal>

            <div className="mt-7 space-y-5">
              {rest.map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 32)} delay={0.05 * (index + 1)}>
                  <p className="max-w-2xl text-base leading-[1.8] text-muted sm:text-[17px]">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1} className="mt-12">
              <dl className="grid overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2">
                {personalFacts.map((fact) => (
                  <div key={fact.label} className="bg-surface p-5 sm:p-6">
                    <dt className="text-[11px] font-medium tracking-[0.18em] text-muted-secondary uppercase">
                      {fact.label}
                    </dt>
                    <dd className="mt-2 text-[15px] leading-relaxed text-foreground">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
