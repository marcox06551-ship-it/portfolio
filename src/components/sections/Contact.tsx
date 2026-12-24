import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-shell relative overflow-hidden bg-background py-28 sm:py-40"
    >
      <div
        aria-hidden="true"
        className="eclipse-glow pointer-events-none absolute top-1/2 left-1/2 size-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30"
      />

      <Container className="relative">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <p className="flex items-center justify-center gap-3 text-[11px] font-medium tracking-[0.22em] text-muted-secondary uppercase">
            <span aria-hidden="true" className="h-px w-6 bg-accent" />
            06 — Contact
          </p>

          <h2
            id="contact-heading"
            className="mt-5 text-[clamp(2.4rem,6vw,4.25rem)] leading-[1.03] font-bold tracking-[-0.035em] text-foreground"
          >
            Have something to say?
          </h2>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-[17px]">
            Whether it&rsquo;s an opportunity, collaboration, project idea or just a conversation,
            feel free to reach out.
          </p>

          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=ianuragthakur001@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-10 inline-flex items-center justify-center gap-2.5 rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-background transition-[transform,background-color,box-shadow] duration-200 ease-out hover:scale-[1.03] hover:bg-white hover:shadow-[0_0_32px_-10px_rgba(255,59,31,0.6)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent active:scale-[0.98] sm:text-[15px]"
          >
            Send Me a Message
            <ArrowUpRight
              aria-hidden="true"
              className="size-[18px] shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </Reveal>
      </Container>
    </section>
  );
}
