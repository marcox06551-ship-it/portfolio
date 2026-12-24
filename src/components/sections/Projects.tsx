import { useState } from "react";
import { ArrowUpRight, Check, Github, ImageOff } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { projects, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";

const WAVEFORM_BARS = Array.from({ length: 58 }, (_, index) => {
  const shape = Math.abs(Math.sin(index * 0.78) * Math.cos(index * 0.31));
  return 16 + Math.round(60 * shape);
});

const ANNOTATION_REGIONS = [
  { x: 96, width: 140, label: "segment_01" },
  { x: 330, width: 160, label: "segment_02" },
];

function AudioWaveform({ label }: { label: string }) {
  return (
    <div className="relative size-full overflow-hidden bg-background-secondary">
      <span
        aria-hidden="true"
        className="eclipse-glow pointer-events-none absolute -top-20 -right-24 size-[340px] rounded-full opacity-40"
      />
      <svg
        viewBox="0 0 600 375"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={label}
        className="relative size-full"
      >
        <g stroke="rgba(255,255,255,0.05)" strokeWidth="1">
          <line x1="0" y1="94" x2="600" y2="94" />
          <line x1="0" y1="188" x2="600" y2="188" />
          <line x1="0" y1="282" x2="600" y2="282" />
        </g>

        {ANNOTATION_REGIONS.map((region) => (
          <g key={region.label}>
            <rect
              x={region.x}
              y="92"
              width={region.width}
              height="188"
              rx="10"
              fill="rgba(255,59,31,0.09)"
              stroke="rgba(255,59,31,0.55)"
              strokeWidth="1"
              strokeDasharray="5 5"
            />
            <text
              x={region.x + 10}
              y="80"
              fill="#a1a1aa"
              fontSize="11"
              fontFamily="Inter, sans-serif"
              letterSpacing="1.4"
            >
              {region.label}
            </text>
          </g>
        ))}

        <g>
          {WAVEFORM_BARS.map((height, index) => {
            const x = 52 + index * 8.5;
            const highlighted = ANNOTATION_REGIONS.some(
              (region) => x + 4 > region.x && x < region.x + region.width,
            );
            return (
              <rect
                key={index}
                x={x}
                y={188 - height / 2}
                width="4"
                height={height}
                rx="2"
                fill={highlighted ? "#ff3b1f" : "rgba(255,255,255,0.32)"}
                opacity={highlighted ? 0.9 : 1}
              />
            );
          })}
        </g>

        <line x1="266" y1="62" x2="266" y2="312" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
        <circle cx="266" cy="62" r="4" fill="#ff3b1f" />

        <g fill="#71717a" fontSize="10" fontFamily="Inter, sans-serif" letterSpacing="1.2">
          <text x="52" y="340">AUDIO</text>
          <text x="486" y="340">ANNOTATION VIEW</text>
        </g>
      </svg>
    </div>
  );
}

function ProjectMedia({ project, imgClassName }: { project: Project; imgClassName?: string }) {
  const [failed, setFailed] = useState(false);

  if (project.visual === "audio") {
    return <AudioWaveform label={project.imageAlt} />;
  }

  if (!project.image || failed) {
    return (
      <div
        role="img"
        aria-label={project.imageAlt}
        className="relative flex size-full flex-col items-center justify-center gap-2.5 overflow-hidden bg-background-secondary text-center"
      >
        <span
          aria-hidden="true"
          className="eclipse-glow pointer-events-none absolute -bottom-24 left-1/2 size-[320px] -translate-x-1/2 rounded-full opacity-40"
        />
        <ImageOff aria-hidden="true" className="relative size-5 text-muted-secondary" />
        <p className="relative px-6 text-xs text-muted-secondary">Screenshot coming soon</p>
      </div>
    );
  }

  return (
    <img
      src={project.image}
      alt={project.imageAlt}
      width={1200}
      height={750}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={cn("size-full", imgClassName)}
    />
  );
}

function InProgressBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-background/85 px-3 py-1 text-[11px] font-medium tracking-[0.12em] text-foreground uppercase backdrop-blur-sm",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="size-1.5 rounded-full bg-accent shadow-[0_0_10px_2px_rgba(255,59,31,0.65)]"
      />
      In Progress
    </span>
  );
}

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-shell bg-background-secondary py-24 sm:py-32"
    >
      <Container>
        <SectionHeading
          eyebrow="02"
          title="Selected Work"
          id="projects-heading"
          description="A collection of practical projects focused on software development, automation and security."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 md:gap-7">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.08}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface transition-[border-color,box-shadow] duration-300 hover:border-line-hover hover:shadow-[0_0_0_1px_rgba(255,59,31,0.14),0_30px_70px_-40px_rgba(255,59,31,0.45)]">
                <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-background-secondary">
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open the ${project.title} repository on GitHub in a new tab`}
                      className="block size-full"
                    >
                      <ProjectMedia
                        project={project}
                        imgClassName="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                      />
                    </a>
                  ) : (
                    <ProjectMedia
                      project={project}
                      imgClassName="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                    />
                  )}
                  <span className="pointer-events-none absolute top-4 left-4 rounded-full border border-line bg-background/80 px-3 py-1 text-[11px] font-medium tracking-[0.12em] text-muted">
                    {project.number}
                  </span>
                  {project.status === "in-progress" ? (
                    <InProgressBadge className="pointer-events-none absolute top-4 right-4" />
                  ) : null}
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-[11px] font-medium tracking-[0.16em] text-accent uppercase">
                    {project.category}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-foreground">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{project.description}</p>

                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-line px-3 py-1 text-xs text-muted"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-3 pt-1">
                    <Button size="sm" onClick={() => setSelected(project)} aria-haspopup="dialog">
                      View Project
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
                      />
                    </Button>
                    {project.liveUrl ? (
                      <Button asChild variant="outline" size="sm">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open the ${project.title} live demo in a new tab`}
                        >
                          Live Demo
                          <ArrowUpRight aria-hidden="true" className="size-4" />
                        </a>
                      </Button>
                    ) : null}
                    {project.repoUrl ? (
                      <Button asChild variant="outline" size="sm">
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open the ${project.title} repository on GitHub in a new tab`}
                        >
                          <Github aria-hidden="true" className="size-4" />
                          GitHub
                          <ArrowUpRight aria-hidden="true" className="size-4" />
                        </a>
                      </Button>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>

      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent>
          {selected ? (
            <>
              <p className="pr-10 text-[11px] font-medium tracking-[0.16em] text-accent uppercase">
                Project {selected.number} · {selected.category}
              </p>
              <DialogTitle className="mt-3 pr-10 text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
                {selected.title}
              </DialogTitle>
              {selected.status === "in-progress" ? (
                <InProgressBadge className="mt-3 border-line bg-background-secondary" />
              ) : null}
              <DialogDescription className="mt-3 text-[15px] leading-relaxed text-muted">
                {selected.description}
              </DialogDescription>

              <div className="mt-6 overflow-hidden rounded-xl border border-line bg-background-secondary">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <ProjectMedia project={selected} imgClassName="object-cover" />
                </div>
              </div>

              {selected.highlights.length > 0 ? (
                <>
                  <h4 className="mt-7 text-sm font-semibold text-foreground">
                    {selected.status === "in-progress" ? "Focus areas" : "What it does"}
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {selected.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-muted">
                        <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}

              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                {selected.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-line px-3 py-1 text-xs text-muted"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
                {selected.repoUrl ? (
                  <Button asChild size="sm">
                    <a
                      href={selected.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open the ${selected.title} repository on GitHub in a new tab`}
                    >
                      <Github aria-hidden="true" className="size-4" />
                      View Repository
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    </a>
                  </Button>
                ) : (
                  <p className="text-xs text-muted-secondary">
                    {selected.status === "in-progress"
                      ? "No public repository link yet."
                      : "A public repository link will be added here once it is available."}
                  </p>
                )}
                <DialogClose asChild>
                  <Button variant="secondary" size="sm">
                    Close
                  </Button>
                </DialogClose>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
