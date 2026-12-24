import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";

type LegalPageProps = {
  label: string;
  title: string;
  intro: string;
  updated?: string;
  children: ReactNode;
};

/** Shared editorial layout for the Privacy Policy and Security pages. */
export function LegalPage({ label, title, intro, updated, children }: LegalPageProps) {
  return (
    <div className="relative overflow-hidden bg-background pt-28 pb-24 sm:pt-36 sm:pb-32">
      <div
        aria-hidden="true"
        className="eclipse-glow pointer-events-none absolute -top-48 left-1/2 size-[560px] -translate-x-1/2 rounded-full opacity-25"
      />

      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl">
          <header className="border-b border-line pb-10">
            <p className="flex items-center gap-3 text-[11px] font-medium tracking-[0.22em] text-muted-secondary uppercase">
              <span aria-hidden="true" className="h-px w-6 bg-accent" />
              {label}
            </p>
            <h1 className="mt-5 text-[clamp(2.4rem,6vw,4rem)] leading-[1.03] font-bold tracking-[-0.035em] text-foreground">
              {title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-[17px]">
              {intro}
            </p>
            {updated ? (
              <p className="mt-6 text-xs tracking-[0.14em] text-muted-secondary uppercase">
                Last updated: {updated}
              </p>
            ) : null}
          </header>

          <div className="mt-12 space-y-12">{children}</div>
        </Reveal>
      </Container>
    </div>
  );
}

type LegalSectionProps = {
  id: string;
  number: string;
  title: string;
  children: ReactNode;
};

export function LegalSection({ id, number, title, children }: LegalSectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-28">
      <h2
        id={`${id}-heading`}
        className="flex items-baseline gap-3 text-xl font-semibold tracking-[-0.02em] text-foreground sm:text-2xl"
      >
        <span aria-hidden="true" className="text-sm font-medium tabular-nums text-accent">
          {number}
        </span>
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-muted sm:text-base">
        {children}
      </div>
    </section>
  );
}

export const legalLinkClass =
  "text-foreground underline decoration-line-hover underline-offset-4 transition-colors duration-200 hover:text-accent";
