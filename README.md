# Anurag Thakur — Portfolio

A premium, cinematic developer portfolio for **Anurag Thakur — AI Engineer & Software Developer**.

The design direction is dark luxury editorial: a matte black canvas, crisp white typography, muted grey supporting text, and a single crimson accent. The signature element is a CSS-only **crimson eclipse** behind the hero headline.

## Tech stack

- React 19 + Vite 7 + TypeScript
- Tailwind CSS v4 (design tokens in `src/styles/globals.css`)
- shadcn/ui-style primitives on Radix UI (`src/components/ui`)
- Motion for React (`motion`) for entrance and scroll reveals
- Lucide React icons
- Inter and Manrope fonts

All dependencies are free and open source. No paid APIs or premium components are used.

## Project structure

```text
portfolio/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── og-image.jpg
│   ├── resume/Anurag_Thakur_Resume.pdf
│   └── images/
│       ├── projects/
│       │   ├── youtube-ai-clipper.webp        (add your screenshot)
│       │   └── web-security-scanner.webp      (add your screenshot)
│       ├── certificates/
│       │   ├── hp-life-professional-networking.png   (add your certificate)
│       │   └── tata-cybersecurity-forage.png         (add your certificate)
│       └── profile/
├── src/
│   ├── components/
│   │   ├── layout/      Navbar, Footer, Container
│   │   ├── sections/    Hero, About, Projects, Skills, Qualification, Certifications, Contact
│   │   ├── ui/          Button, Dialog, Sheet
│   │   ├── motion/      Reveal
│   │   └── shared/      Eclipse, SectionHeading, LegalPage
│   ├── data/            personal.ts, projects.ts, skills.ts
│   ├── hooks/           use-active-section.ts, use-scrolled.ts
│   ├── lib/             utils.ts, animations.ts
│   ├── pages/           PrivacyPolicy.tsx, Security.tsx
│   ├── styles/globals.css
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── vite.config.ts
└── tsconfig*.json
```

## Installation

Requires Node.js 20.19+ (or 22.12+) and npm.

```bash
cd portfolio
npm install
```

## Development

```bash
npm run dev
```

Open the local URL that Vite prints (default `http://127.0.0.1:5173`).

## Type check and production build

```bash
npm run typecheck
npm run build
npm run preview
```

The production site is written to `dist/`.

## Contact section

The Contact section is minimal: a centered label (`06 — Contact`), the heading "Have something to say?", one short paragraph and one white pill button,
**Send Me a Message**. The button opens Gmail Compose in a new tab with **ianuragthakur001@gmail.com** filled in as the recipient, so visitors do not need a default email app.

There is no contact form, no backend, no database and no Gmail API integration. The website does not receive or store messages.

The navbar Contact button and the footer email link use `mailto:ianuragthakur001@gmail.com`.

## Social profiles and project repositories

Verified profile links in `src/data/personal.ts`:

- LinkedIn: `https://www.linkedin.com/in/anurag-thakur-87831237a/`
- GitHub: `https://github.com/marcox06551-ship-it`

All external links open in a new tab with `rel="noopener noreferrer"`, and social cards have accessible labels.

Project repositories (`repoUrl` in `src/data/projects.ts`):

- **YouTube AI Clipper** — `https://github.com/marcox06551-ship-it/youtube-ai-clipper` (taken from the local Git remote of the project).
- **Web Security Scanner** — **needs your URL.** `repoUrl` is `null`, so no GitHub button is shown until you add the real repository URL. Never use the profile URL here.
- **Audio Annotation** — `repoUrl` is `null`; in progress.

When `repoUrl` is set, the card screenshot and the GitHub buttons open the repository in a new tab.

## Assets still needed

No uploaded screenshots or certificate images were found in the workspace. The site shows a neutral "coming soon" panel until you add the real files at these exact paths:

- `public/images/projects/youtube-ai-clipper.webp` — real YouTube AI Clipper screenshot.
- `public/images/projects/web-security-scanner.webp` — real Web Security Scanner screenshot.
- `public/images/certificates/hp-life-professional-networking.png` — HP LIFE certificate.
- `public/images/certificates/tata-cybersecurity-forage.png` — Forage certificate.

Notes:

- If your originals are PNG or JPEG, you can keep that format. Update the `image` path for that file in `src/data/projects.ts` or `src/data/personal.ts` (`certifications`) if the extension changes.
- Recommended project screenshot size: about 1200 × 750 (16:10). Cards use `object-cover`, so keep interface details away from the edges.
- After adding images, update `imageAlt` text to describe the real image.
- Certificate cards open a modal with zoom, an "Open original" link and a close button. They work on mobile.
- The **resume PDF** at `public/resume/Anurag_Thakur_Resume.pdf` is still a starter file. Replace it with your real resume using the same file name.

## Privacy Policy and Security pages

- `/privacy-policy` — Privacy Policy (`src/pages/PrivacyPolicy.tsx`)
- `/security` — Security practices and contact (`src/pages/Security.tsx`)

Both pages use the shared editorial layout in `src/components/shared/LegalPage.tsx`. The footer links to both pages. Routing is a small path check in `src/App.tsx`, so no router package is needed.

## Security and headers

- Production HTTP security headers (CSP, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, X-Frame-Options) are set by the host, not by React.
- **Vercel:** `vercel.json` sets the headers and the rewrites for `/privacy-policy` and `/security`.
- **Netlify / Cloudflare Pages:** `public/_headers` sets the headers and `public/_redirects` sets the page fallbacks. Both files are copied into `dist/` by the build.
- **GitHub Pages** cannot set custom response headers. Use a host that can, such as Vercel, Netlify or Cloudflare Pages.
- `npm run preview` sends the same headers (except HSTS) so you can test the CSP locally.
- The site has no cookies, analytics, tracking, contact form, backend or secrets. External resources are Google Fonts and outbound links.

## Deployment (GitHub Pages)

The site is deployed to GitHub Pages by GitHub Actions.

- Repository: `https://github.com/marcox06551-ship-it/portfolio`
- Live site: `https://marcox06551-ship-it.github.io/portfolio/`
- Workflow: `.github/workflows/deploy.yml`
- Vite `base`: `/portfolio/` (matches the repository name)

The workflow runs on every push to `main`: it installs with `npm ci`, runs `npm run typecheck`, runs `npm run build`, uploads `dist/` and deploys it to Pages.

In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions** once.

Vite copies `index.html` to `404.html`, `privacy-policy/index.html` and `security/index.html` in `dist/`, so direct page URLs load on GitHub Pages. Public asset paths go through `withBase()` in `src/lib/paths.ts`.

### Other hosts

- **Netlify:** connect the repository, base directory `portfolio`, build command `npm run build`, publish directory `dist`.
- **Vercel / Cloudflare Pages:** same build command and output directory.
- **Custom domain on GitHub Pages:** set `base` to `/` in `vite.config.ts`, add `public/CNAME`, and update the canonical and Open Graph URLs in `index.html` and `src/data/personal.ts`.

GitHub Pages cannot set custom response headers. HTTPS is enabled by GitHub Pages. HSTS only applies on hosts that read `public/_headers` or `vercel.json`.

## Configuration reference

| What | Where |
| --- | --- |
| Email, LinkedIn, GitHub, resume path | `src/data/personal.ts` → `siteConfig` |
| Qualifications and certifications | `src/data/personal.ts` → `qualifications`, `certifications` |
| Nav links (Qualification uses `#qualification`) | `src/data/personal.ts` → `navLinks` |
| Projects, screenshots, repo URLs | `src/data/projects.ts` |
| Skills | `src/data/skills.ts` |
| Contact button email | `src/data/personal.ts` → `siteConfig.email` |

## Accessibility and motion

- Semantic landmarks, one `h1`, labelled sections, visible focus rings and a skip link.
- Mobile menu, project dialog and certificate lightbox use Radix Dialog (keyboard navigation, focus trap, Escape to close).
- `prefers-reduced-motion` is honoured in CSS and with Motion's `MotionConfig reducedMotion="user"`.
- The eclipse and all lighting are CSS gradients, so they add no JavaScript or image weight.
