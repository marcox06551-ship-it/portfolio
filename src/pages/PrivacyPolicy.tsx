import { LegalPage, LegalSection, legalLinkClass } from "@/components/shared/LegalPage";
import { siteConfig } from "@/data/personal";

const GMAIL_COMPOSE_URL =
  "https://mail.google.com/mail/?view=cm&fs=1&to=ianuragthakur001@gmail.com";

export function PrivacyPolicy() {
  return (
    <LegalPage
      label="Legal"
      title="Privacy Policy"
      updated="23 December 2026"
      intro="This Privacy Policy explains how the personal portfolio website of Anurag Thakur handles information. It is written in plain language. It describes what the website does and does not do."
    >
      <LegalSection id="introduction" number="01" title="Introduction">
        <p>
          This website is the personal portfolio of Anurag Thakur, located in Himachal Pradesh,
          India. It presents his background, projects, skills, qualifications and certifications.
        </p>
        <p>
          This policy explains what happens to information when you visit the website. If you do
          not agree with this policy, please do not use the website.
        </p>
      </LegalSection>

      <LegalSection id="information-we-collect" number="02" title="Information We Collect">
        <p>
          The website itself does not collect personal information from visitors. There is no
          account system, no contact form and no comment feature.
        </p>
        <p>
          The <strong className="font-medium text-foreground">Send Me a Message</strong> button
          opens Gmail Compose in a new browser tab with the owner&rsquo;s email address filled in
          as the recipient. The message is composed and sent from your own Google account. Nothing
          is sent to this website, and the website does not receive, read or store your message.
        </p>
        <p>
          Like most websites, the hosting provider that serves this website may process technical
          information through server logs. This can include your IP address, browser type,
          requested page, referring page and the date and time of your request. This depends on
          the hosting provider&rsquo;s configuration, and the owner does not control those logs.
        </p>
      </LegalSection>

      <LegalSection id="information-we-do-not-collect" number="03" title="Information We Do Not Collect">
        <p>The website does not collect the following through the website itself:</p>
        <ul className="list-disc space-y-2 pl-5 marker:text-accent">
          <li>Names, email addresses, phone numbers or other details entered into a form.</li>
          <li>Messages or attachments submitted through the website.</li>
          <li>Account details, usernames or passwords.</li>
          <li>Payment or financial information.</li>
          <li>Precise location data.</li>
          <li>Cookies, advertising identifiers or device fingerprints.</li>
          <li>Usage statistics through analytics or tracking tools.</li>
        </ul>
      </LegalSection>

      <LegalSection id="how-information-is-used" number="04" title="How Information Is Used">
        <p>
          The website does not use visitor information for marketing, advertising, profiling or
          sale to third parties.
        </p>
        <p>
          If you send an email to the owner, your email address and message are used only to read
          your message and reply to you, or to take the action you request.
        </p>
        <p>
          If the hosting provider keeps server logs, those logs may be used for security,
          troubleshooting and keeping the website available.
        </p>
      </LegalSection>

      <LegalSection id="cookies-and-tracking" number="05" title="Cookies and Tracking Technologies">
        <p>
          This website does not set cookies. It does not use local storage, session storage,
          analytics, advertising pixels, heatmaps or other tracking technologies.
        </p>
        <p>
          The website loads its display fonts (Inter and Manrope) from Google Fonts. To do this,
          your browser sends a request to Google&rsquo;s servers, which receives technical
          information such as your IP address and browser details. Google&rsquo;s own privacy
          policy applies to that request.
        </p>
        <p>
          External websites you open from this site, such as Gmail, LinkedIn and GitHub, may set
          their own cookies. This website does not control those cookies.
        </p>
      </LegalSection>

      <LegalSection id="third-party-services" number="06" title="Third-Party Services">
        <p>The website uses or links to a small number of external services:</p>
        <ul className="list-disc space-y-2 pl-5 marker:text-accent">
          <li>
            <strong className="font-medium text-foreground">Hosting provider.</strong> Serves the
            website files and may keep server logs as described above.
          </li>
          <li>
            <strong className="font-medium text-foreground">Google Fonts.</strong> Delivers the
            website&rsquo;s typography from Google servers. See the{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className={legalLinkClass}
            >
              Google Privacy Policy
            </a>
            .
          </li>
          <li>
            <strong className="font-medium text-foreground">Gmail Compose.</strong> Opens when you
            click the contact button. See the{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className={legalLinkClass}
            >
              Google Privacy Policy
            </a>
            .
          </li>
          <li>
            <strong className="font-medium text-foreground">LinkedIn and GitHub.</strong> Profile
            and project links open these websites. See the{" "}
            <a
              href="https://www.linkedin.com/legal/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className={legalLinkClass}
            >
              LinkedIn Privacy Policy
            </a>{" "}
            and the{" "}
            <a
              href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
              target="_blank"
              rel="noopener noreferrer"
              className={legalLinkClass}
            >
              GitHub Privacy Statement
            </a>
            .
          </li>
        </ul>
        <p>
          The website does not embed social media widgets, videos, maps, comment systems or other
          embedded content.
        </p>
        <p>
          These services are controlled by other companies. They have their own privacy policies,
          and this website does not control how they handle your information.
        </p>
      </LegalSection>

      <LegalSection id="external-links" number="07" title="External Links">
        <p>
          The website contains links to external websites, including Gmail, LinkedIn, GitHub and
          certificate or project resources. When you click an external link, you leave this website
          and the other website&rsquo;s privacy policy applies.
        </p>
        <p>
          External links that open in a new tab use <code className="text-foreground">noopener</code>{" "}
          and <code className="text-foreground">noreferrer</code> to limit access between tabs.
          The owner is not responsible for the content, security or privacy practices of external
          websites.
        </p>
      </LegalSection>

      <LegalSection id="data-security" number="08" title="Data Security">
        <p>
          The website does not store visitor personal data on a server, so there is no visitor
          database or contact-form inbox to protect.
        </p>
        <p>
          The owner takes reasonable steps to protect the website, such as serving it over HTTPS
          on the production domain, using restrictive security headers, keeping dependencies
          minimal and avoiding any backend or stored secrets.
        </p>
        <p>
          No method of transmission over the internet or electronic storage is fully secure. The
          owner cannot guarantee absolute security.
        </p>
      </LegalSection>

      <LegalSection id="data-retention" number="09" title="Data Retention">
        <p>The website does not retain visitor personal data.</p>
        <p>
          If you send an email, the message and your email address remain in the owner&rsquo;s
          mailbox and in your own sent mail. The owner keeps such messages only as long as needed
          to respond and handle your request, or as required by law, and deletes them when they are
          no longer needed.
        </p>
        <p>
          Server logs kept by the hosting provider are retained according to that provider&rsquo;s
          own policy.
        </p>
      </LegalSection>

      <LegalSection id="childrens-privacy" number="10" title="Children's Privacy">
        <p>
          This website is a professional portfolio and is not directed at children. The owner does
          not knowingly collect personal information from children through this website.
        </p>
        <p>
          If you believe a child has sent personal information to the owner by email, please
          contact the owner so it can be deleted.
        </p>
      </LegalSection>

      <LegalSection id="your-privacy-rights" number="11" title="Your Privacy Rights">
        <p>
          In India, the Digital Personal Data Protection Act, 2023 (DPDP Act), together with the
          rules notified under it in 2025, sets out rights for individuals in relation to their
          digital personal data, subject to the terms of that law. These rights include access to
          personal data, correction and erasure, and grievance redressal, where the law applies.
        </p>
        <p>
          Because this website does not collect personal data through the website, the owner may
          hold little or no personal data about you. The main case is an email you send directly.
          You can ask the owner to access, correct or delete personal data you sent by email.
        </p>
        <p>
          To make a request, email{" "}
          <a href={GMAIL_COMPOSE_URL} target="_blank" rel="noopener noreferrer" className={legalLinkClass}>
            {siteConfig.email}
          </a>
          .
        </p>
        <p>
          This policy describes the website&rsquo;s current practices in clear language. It is not
          legal advice, and it does not claim that the website or its owner is certified or fully
          compliant with any specific law.
        </p>
      </LegalSection>

      <LegalSection id="changes" number="12" title="Changes to This Privacy Policy">
        <p>
          This policy may be updated from time to time to reflect changes to the website or to
          applicable law. The date at the top of this page shows when it was last revised.
        </p>
        <p>
          When changes are made, the new version is posted on this page. Please review this page
          from time to time.
        </p>
      </LegalSection>

      <LegalSection id="contact" number="13" title="Contact Information">
        <p>For questions about this Privacy Policy or your personal data, contact:</p>
        <p>
          <strong className="font-medium text-foreground">{siteConfig.name}</strong>
          <br />
          Himachal Pradesh, India
          <br />
          Email:{" "}
          <a href={GMAIL_COMPOSE_URL} target="_blank" rel="noopener noreferrer" className={legalLinkClass}>
            {siteConfig.email}
          </a>
        </p>
      </LegalSection>
    </LegalPage>
  );
}
