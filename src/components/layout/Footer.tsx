import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { navLinks, siteConfig } from "@/data/personal";
import { isHomePath, withBase } from "@/lib/paths";

export function Footer() {
  const year = new Date().getFullYear();
  // On the Privacy Policy and Security pages, section links point back to the home page.
  const homePrefix = isHomePath(window.location.pathname) ? "" : withBase("/");

  return (
    <footer className="border-t border-line bg-background">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <a
              href={`${homePrefix}#top`}
              className="inline-flex items-baseline text-2xl font-bold tracking-[-0.04em] text-foreground"
              aria-label={`${siteConfig.name} — back to top`}
            >
              AT<span className="text-accent">.</span>
            </a>
            <p className="mt-4 text-base font-semibold text-foreground">{siteConfig.name}</p>
            <p className="mt-1 text-sm text-muted">{siteConfig.role}</p>
            <p className="mt-4 text-sm text-muted-secondary">{siteConfig.location}</p>
          </div>

          <nav aria-label="Footer">
            <p className="text-[11px] font-medium tracking-[0.2em] text-muted-secondary uppercase">
              Navigate
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`${homePrefix}${link.href}`}
                    className="text-sm text-muted transition-colors duration-200 hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-[11px] font-medium tracking-[0.2em] text-muted-secondary uppercase">
              Connect
            </p>
            <ul className="mt-4 flex flex-col gap-3">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  aria-label={`Email Anurag Thakur at ${siteConfig.email}`}
                  className="group inline-flex items-center gap-2 text-sm text-muted transition-colors duration-200 hover:text-foreground"
                >
                  <Mail className="size-4 text-muted-secondary transition-colors duration-200 group-hover:text-accent" aria-hidden="true" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Anurag Thakur's LinkedIn profile in a new tab"
                  className="group inline-flex items-center gap-2 text-sm text-muted transition-colors duration-200 hover:text-foreground"
                >
                  <Linkedin className="size-4 text-muted-secondary transition-colors duration-200 group-hover:text-accent" aria-hidden="true" />
                  LinkedIn
                  <ArrowUpRight className="size-3 text-muted-secondary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Anurag Thakur's GitHub profile in a new tab"
                  className="group inline-flex items-center gap-2 text-sm text-muted transition-colors duration-200 hover:text-foreground"
                >
                  <Github className="size-4 text-muted-secondary transition-colors duration-200 group-hover:text-accent" aria-hidden="true" />
                  GitHub
                  <ArrowUpRight className="size-3 text-muted-secondary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-xs text-muted-secondary sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-col gap-2 sm:items-end">
            <ul className="flex items-center gap-5">
              <li>
                <a
                  href={withBase("/privacy-policy")}
                  className="transition-colors duration-200 hover:text-foreground"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href={withBase("/security")}
                  className="transition-colors duration-200 hover:text-foreground"
                >
                  Security
                </a>
              </li>
            </ul>
            <p>Designed and built with care.</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
