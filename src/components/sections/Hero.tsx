import { motion } from "motion/react";
import { ArrowUpRight, Download, MapPin } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Eclipse } from "@/components/shared/Eclipse";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/data/personal";
import { heroEnter, revealTransition, staggerContainer } from "@/lib/animations";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24"
    >
      <Eclipse className="top-[38%] left-1/2 w-[min(132vw,620px)] -translate-x-1/2 -translate-y-1/2 sm:top-[44%] sm:w-[min(116vw,820px)]" />

      <Container className="relative z-10">
        <motion.div
          className="flex flex-col items-center text-center"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <motion.p
            variants={heroEnter}
            transition={revealTransition}
            className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 px-4 py-1.5 text-[10px] font-medium tracking-[0.2em] text-muted uppercase sm:text-[11px]"
          >
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
            {siteConfig.badge}
          </motion.p>

          <motion.h1
            id="hero-heading"
            variants={heroEnter}
            transition={revealTransition}
            className="mt-7 max-w-[16ch] text-[clamp(2.3rem,8.4vw,6.5rem)] leading-[0.98] font-bold tracking-[-0.04em] text-foreground sm:max-w-[15ch]"
          >
            Building intelligent digital experiences
            <span className="text-accent">.</span>
          </motion.h1>

          <motion.p
            variants={heroEnter}
            transition={revealTransition}
            className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg sm:leading-8"
          >
            I&rsquo;m Anurag Thakur, an aspiring AI Engineer and Software Developer focused on building
            practical software, automation tools and intelligent digital experiences.
          </motion.p>

          <motion.div
            variants={heroEnter}
            transition={revealTransition}
            className="mt-9 flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center"
          >
            <Button asChild size="lg">
              <a href="#projects">
                Explore My Work
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-[18px] transition-transform duration-200 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
                />
              </a>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <a href={siteConfig.resume.href} download={siteConfig.resume.fileName}>
                <Download
                  aria-hidden="true"
                  className="size-[17px] transition-transform duration-200 group-hover/button:translate-y-0.5"
                />
                Download Resume
              </a>
            </Button>
          </motion.div>

          <motion.p
            variants={heroEnter}
            transition={revealTransition}
            className="mt-9 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[13px] leading-relaxed text-muted-secondary"
          >
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
              {siteConfig.location}
            </span>
            <span aria-hidden="true" className="hidden h-3 w-px bg-line-hover sm:block" />
            <span>{siteConfig.availability}</span>
          </motion.p>
        </motion.div>
      </Container>
    </section>
  );
}
