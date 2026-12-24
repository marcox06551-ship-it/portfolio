import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { qualifications } from "@/data/personal";

export function Qualification() {
  return (
    <section
      id="qualification"
      aria-labelledby="qualification-heading"
      className="section-shell bg-background-secondary py-24 sm:py-32"
    >
      <Container>
        <SectionHeading
          eyebrow="04"
          title="Education & Qualifications"
          id="qualification-heading"
          description="My academic background and the data annotation training I am completing alongside it."
        />

        <ol className="relative mt-14 ml-1.5 border-l border-line sm:ml-2">
          {qualifications.map((entry, index) => (
            <li key={entry.title} className="relative pb-10 pl-8 last:pb-0 sm:pl-10">
              <span
                aria-hidden="true"
                className="absolute top-2 -left-[5px] size-[9px] rounded-full bg-accent ring-4 ring-background-secondary"
              />
              <Reveal delay={index * 0.08}>
                <div className="rounded-card border border-line bg-surface p-6 transition-colors duration-300 hover:border-line-hover sm:p-7">
                  <div className="flex flex-col gap-1">
                    <h3 className="text-xl font-semibold tracking-[-0.015em] text-foreground sm:text-[22px]">
                      {entry.title}
                    </h3>
                    <p className="text-[15px] text-muted">{entry.institution}</p>
                  </div>

                  <p className="mt-4 inline-flex rounded-full border border-line bg-background-secondary px-3 py-1 text-xs text-muted-secondary">
                    {entry.meta}
                  </p>

                  {entry.points.length > 0 ? (
                    <ul className="mt-5 space-y-2.5">
                      {entry.points.map((point) => (
                        <li key={point} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                          <span aria-hidden="true" className="mt-2.5 size-1 shrink-0 rounded-full bg-accent/80" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
