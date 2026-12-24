import { LegalPage, LegalSection, legalLinkClass } from "@/components/shared/LegalPage";
import { siteConfig } from "@/data/personal";

const GMAIL_COMPOSE_URL =
  "https://mail.google.com/mail/?view=cm&fs=1&to=ianuragthakur001@gmail.com";

export function Security() {
  return (
    <LegalPage
      label="Security"
      title="Security"
      updated="23 December 2026"
      intro="This page explains how the portfolio website is built and the security practices used to protect it. It describes real measures only. It does not list certifications or test results that do not exist."
    >
      <LegalSection id="https" number="01" title="HTTPS Protection">
        <p>
          The website is designed to be served over HTTPS on the production domain. HTTPS encrypts
          traffic between your browser and the server, so other parties cannot easily read or
          change the pages in transit.
        </p>
        <p>
          The site is deployed on GitHub Pages, which serves it over HTTPS. GitHub Pages does not
          allow custom response headers, so headers such as HSTS are only sent on hosts that read
          the project hosting configuration files. HSTS only takes effect after the site is
          served over HTTPS, so it must be confirmed on the live domain.
        </p>
        <p>
          The local development server uses plain HTTP. Local development is not the production
          website.
        </p>
      </LegalSection>

      <LegalSection id="hosting" number="02" title="Secure Hosting Configuration">
        <p>
          This is a static website. It has no server-side code, no database, no backend, no user
          accounts and no contact form. The production build contains only static files: HTML,
          CSS, JavaScript, images and the resume PDF.
        </p>
        <p>
          Security headers and routing rules are set in the hosting configuration files of the
          project, not in React components. For GitHub Pages, the build creates a page folder
          for the Privacy Policy and Security pages so they load correctly when opened directly.
        </p>
        <p>
          Production builds do not publish source maps. Minified assets are served instead.
        </p>
      </LegalSection>

      <LegalSection id="security-headers" number="03" title="Security Headers">
        <p>
          The hosting configuration files in the project define these HTTP response headers. They
          are active on hosts that support custom headers, such as Vercel, Netlify and Cloudflare
          Pages. GitHub Pages does not support custom headers.
        </p>
        <ul className="list-disc space-y-3 pl-5 marker:text-accent">
          <li>
            <strong className="font-medium text-foreground">Content-Security-Policy.</strong>{" "}
            Limits where scripts, styles, fonts, images and connections can load from. Scripts
            come only from the website itself. Styles and fonts are allowed from the website and
            Google Fonts. Images are allowed from the website and inline data images. Embedded
            frames, plugins and form submissions are blocked. The page cannot be framed by other
            sites. Inline style attributes are allowed because the animation library sets them.
          </li>
          <li>
            <strong className="font-medium text-foreground">Strict-Transport-Security.</strong>{" "}
            Tells browsers to use HTTPS after the production domain is confirmed to work over
            HTTPS.
          </li>
          <li>
            <strong className="font-medium text-foreground">X-Content-Type-Options: nosniff.</strong>{" "}
            Stops browsers from guessing file types.
          </li>
          <li>
            <strong className="font-medium text-foreground">Referrer-Policy.</strong> Uses{" "}
            <code className="text-foreground">strict-origin-when-cross-origin</code> so external
            sites receive limited referrer information.
          </li>
          <li>
            <strong className="font-medium text-foreground">Permissions-Policy.</strong> Turns off
            browser features the site does not use, such as camera, microphone, geolocation and
            payment.
          </li>
          <li>
            <strong className="font-medium text-foreground">X-Frame-Options: DENY.</strong> Blocks
            framing. The Content-Security-Policy <code className="text-foreground">frame-ancestors</code>{" "}
            rule is the main framing protection for modern browsers.
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="dependencies" number="04" title="Dependency Maintenance">
        <p>
          The website uses a small set of open-source packages. The dependency list is kept short
          to reduce risk. The lock file pins exact versions so builds are repeatable.
        </p>
        <p>
          Dependencies are checked with <code className="text-foreground">npm audit</code>. Updates
          are applied carefully, and the type check and production build are run after updates.
        </p>
      </LegalSection>

      <LegalSection id="data-minimization" number="05" title="Data Minimization">
        <p>
          The website collects no visitor data. There are no cookies, no analytics, no tracking
          scripts and no contact form. The contact button opens Gmail Compose directly, so no
          message passes through the website.
        </p>
        <p>
          The website has no backend to protect and stores no secrets. Visitor messages are not
          stored on any website server.
        </p>
      </LegalSection>

      <LegalSection id="external-services" number="06" title="External Service Limitations">
        <p>
          The website links to Gmail, LinkedIn and GitHub, and loads fonts from Google Fonts.
          These services are operated by other companies and are outside the owner&rsquo;s control.
          Their own security and privacy policies apply when you use them.
        </p>
        <p>
          External links that open in a new tab use <code className="text-foreground">noopener</code>{" "}
          and <code className="text-foreground">noreferrer</code>. The owner cannot guarantee the
          security of third-party services.
        </p>
      </LegalSection>

      <LegalSection id="reporting" number="07" title="Responsible Vulnerability Reporting">
        <p>
          If you find a security problem in this website, please report it to the owner by email at{" "}
          <a href={GMAIL_COMPOSE_URL} target="_blank" rel="noopener noreferrer" className={legalLinkClass}>
            {siteConfig.email}
          </a>
          .
        </p>
        <p>Please include the affected page, a short description of the issue and the steps to reproduce it.</p>
        <p>
          When testing, please do not access other people&rsquo;s data, do not disrupt the website
          and do not publicly share the issue before it is fixed. The owner will review reports and
          respond when possible. There is no bug bounty program and no payment for reports.
        </p>
        <p>
          The website has not been penetration-tested by a third party, and no security
          certifications are claimed.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
