import { useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteConfig, navLinks } from "@/data/personal";
import { useActiveSection } from "@/hooks/use-active-section";
import { useScrolled } from "@/hooks/use-scrolled";
import { isHomePath, withBase } from "@/lib/paths";
import { cn } from "@/lib/utils";

const sectionIds = navLinks.map((link) => link.id);

export function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(16);
  const active = useActiveSection(sectionIds);
  // On the Privacy Policy and Security pages, section links point back to the home page.
  const homePrefix = isHomePath(window.location.pathname) ? "" : withBase("/");

  return (
    <header className="fixed inset-x-0 top-0 z-40 pt-3 sm:pt-4">
      <Container>
        <nav
          aria-label="Primary"
          className={cn(
            "flex h-14 items-center justify-between rounded-full border px-3 pl-4 transition-[background-color,border-color,box-shadow] duration-300 sm:px-4 sm:pl-5",
            scrolled
              ? "border-line bg-background/85 shadow-[0_18px_40px_-24px_rgba(0,0,0,0.9)] backdrop-blur-md"
              : "border-line/70 bg-background/45 backdrop-blur-sm",
          )}
        >
          <a
            href={`${homePrefix}#top`}
            className="flex items-center gap-1 text-lg font-bold tracking-[-0.04em] text-foreground transition-colors duration-200 hover:text-white"
            aria-label={`${siteConfig.name} — back to top`}
          >
            AT<span className="text-accent">.</span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`${homePrefix}${link.href}`}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "relative rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors duration-200",
                      isActive ? "text-foreground" : "text-muted hover:text-foreground",
                    )}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-accent transition-opacity duration-200",
                        isActive ? "opacity-100" : "opacity-0",
                      )}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <Button asChild size="sm" className="h-9 px-4">
              <a href={`mailto:${siteConfig.email}`}>
                Contact
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
                />
              </a>
            </Button>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  className="inline-flex size-10 items-center justify-center rounded-full border border-line text-muted transition-colors duration-200 hover:border-line-hover hover:text-foreground focus-visible:outline-2 focus-visible:outline-accent lg:hidden"
                  aria-label="Open navigation menu"
                >
                  <Menu className="size-[18px]" aria-hidden="true" />
                </button>
              </SheetTrigger>
              <SheetContent>
                <SheetTitle className="text-lg font-bold tracking-[-0.03em]">
                  AT<span className="text-accent">.</span>
                </SheetTitle>
                <SheetDescription className="sr-only">
                  Navigate to a section of the portfolio.
                </SheetDescription>

                <ul className="mt-10 flex flex-col gap-1">
                  {navLinks.map((link, index) => {
                    const isActive = active === link.id;
                    return (
                      <li key={link.id}>
                        <SheetClose asChild>
                          <a
                            href={`${homePrefix}${link.href}`}
                            aria-current={isActive ? "true" : undefined}
                            className={cn(
                              "flex items-center justify-between rounded-xl px-3 py-3.5 text-lg font-medium transition-colors duration-200",
                              isActive
                                ? "bg-surface text-foreground"
                                : "text-muted hover:bg-surface hover:text-foreground",
                            )}
                          >
                            {link.label}
                            <span className="text-xs tabular-nums text-muted-secondary">
                              0{index + 1}
                            </span>
                          </a>
                        </SheetClose>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-auto flex flex-col gap-3 border-t border-line pt-6">
                  <Button asChild size="lg" className="w-full">
                    <a href={`mailto:${siteConfig.email}`} onClick={() => setOpen(false)}>
                      Contact
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
                      />
                    </a>
                  </Button>
                  <p className="text-center text-xs text-muted-secondary">
                    {siteConfig.location}
                  </p>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </Container>
    </header>
  );
}
