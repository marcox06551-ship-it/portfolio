import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { About } from "@/components/sections/About";
import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { Qualification } from "@/components/sections/Qualification";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { PrivacyPolicy } from "@/pages/PrivacyPolicy";
import { Security } from "@/pages/Security";
import { stripBase } from "@/lib/paths";

const HOME_TITLE = "Anurag Thakur — AI Engineer & Software Developer";

const routes = {
  "/privacy-policy": { title: "Privacy Policy — Anurag Thakur", Page: PrivacyPolicy },
  "/security": { title: "Security — Anurag Thakur", Page: Security },
} as const;

function normalizePath(pathname: string) {
  const path = pathname.replace(/\/+$/, "");
  return path === "" ? "/" : path;
}

export default function App() {
  const path = normalizePath(stripBase(window.location.pathname));
  const route = routes[path as keyof typeof routes];
  const pageTitle = route ? route.title : HOME_TITLE;

  useEffect(() => {
    document.title = pageTitle;
    window.scrollTo(0, 0);
  }, [pageTitle]);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-background"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        {route ? (
          <route.Page />
        ) : (
          <>
            <Hero />
            <About />
            <Projects />
            <Skills />
            <Qualification />
            <Certifications />
            <Contact />
          </>
        )}
      </main>

      <Footer />
    </MotionConfig>
  );
}
