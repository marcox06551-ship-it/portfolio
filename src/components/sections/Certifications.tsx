import { useState } from "react";
import { Award, BadgeCheck, ExternalLink, ImageOff, ZoomIn, ZoomOut } from "lucide-react";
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
import { certifications, type Certification } from "@/data/personal";
import { cn } from "@/lib/utils";

const certIcons = [BadgeCheck, Award];

export function Certifications() {
  const [selected, setSelected] = useState<Certification | null>(null);
  const [imageFailed, setImageFailed] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [thumbFailed, setThumbFailed] = useState<Record<number, boolean>>({});

  function openCertificate(certification: Certification) {
    setSelected(certification);
    setImageFailed(false);
    setZoomed(false);
  }

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="section-shell bg-background py-24 sm:py-32"
    >
      <Container>
        <SectionHeading
          eyebrow="05"
          title="Certifications & Learning"
          id="certifications-heading"
          description="Courses and job simulations that support my work in security and professional growth. Select a certificate to view it."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 sm:gap-6">
          {certifications.map((certification, index) => {
            const Icon = certIcons[index % certIcons.length] ?? Award;
            return (
              <Reveal key={certification.name} delay={index * 0.08}>
                <button
                  type="button"
                  onClick={() => openCertificate(certification)}
                  aria-haspopup="dialog"
                  aria-label={`View certificate: ${certification.name} from ${certification.provider}, ${certification.date}`}
                  className="group flex h-full w-full cursor-pointer items-start gap-4 rounded-card border border-line bg-surface p-6 text-left transition-[border-color,background-color] duration-300 hover:border-line-hover hover:bg-surface-hover sm:p-7"
                >
                  <span className="relative inline-flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line bg-background-secondary text-muted transition-colors duration-200 group-hover:text-accent">
                    {thumbFailed[index] ? (
                      <Icon className="size-5" aria-hidden="true" />
                    ) : (
                      <img
                        src={certification.image}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                        onError={() =>
                          setThumbFailed((current) => ({
                            ...current,
                            [index]: true,
                          }))
                        }
                        className="size-full object-cover"
                      />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-base font-semibold tracking-[-0.01em] text-foreground sm:text-[17px]">
                      {certification.name}
                    </span>
                    <span className="mt-1.5 block text-sm text-muted">
                      {certification.provider} · {certification.date}
                    </span>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-muted-secondary transition-colors duration-200 group-hover:text-accent">
                      <ZoomIn className="size-3.5" aria-hidden="true" />
                      View certificate
                    </span>
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </Container>

      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent className="w-[min(94vw,960px)] p-5 sm:p-7">
          {selected ? (
            <>
              <div className="pr-10">
                <p className="text-[11px] font-medium tracking-[0.16em] text-accent uppercase">
                  Certificate · {selected.provider}
                </p>
                <DialogTitle className="mt-2 text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
                  {selected.name}
                </DialogTitle>
                <DialogDescription className="mt-1.5 text-sm text-muted">
                  Issued {selected.date} by {selected.provider}
                </DialogDescription>
              </div>

              <div
                className={cn(
                  "mt-5 min-h-[220px] overflow-auto overscroll-contain rounded-xl border border-line bg-background-secondary",
                  zoomed ? "max-h-[55vh]" : "max-h-[62vh]",
                )}
              >
                {imageFailed ? (
                  <div className="flex min-h-[220px] flex-col items-center justify-center gap-3 p-8 text-center">
                    <ImageOff className="size-6 text-muted-secondary" aria-hidden="true" />
                    <p className="text-sm text-muted">Certificate image will be added soon.</p>
                  </div>
                ) : (
                  <img
                    src={selected.image}
                    alt={selected.imageAlt}
                    decoding="async"
                    onError={() => setImageFailed(true)}
                    className={cn(
                      "block h-auto max-w-none",
                      zoomed ? "w-[180%] sm:w-[150%]" : "w-full",
                    )}
                  />
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {!imageFailed ? (
                    <>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => setZoomed((current) => !current)}
                        aria-pressed={zoomed}
                      >
                        {zoomed ? (
                          <ZoomOut aria-hidden="true" className="size-4" />
                        ) : (
                          <ZoomIn aria-hidden="true" className="size-4" />
                        )}
                        {zoomed ? "Zoom out" : "Zoom in"}
                      </Button>
                      <Button asChild variant="outline" size="sm">
                        <a
                          href={selected.image}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open the original ${selected.name} certificate image in a new tab`}
                        >
                          <ExternalLink aria-hidden="true" className="size-4" />
                          Open original
                        </a>
                      </Button>
                    </>
                  ) : null}
                </div>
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
