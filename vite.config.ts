import fs from "node:fs";
import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

// Production headers are configured in vercel.json and public/_headers.
// These preview headers match them so `npm run preview` can be tested locally.
const previewHeaders = {
  "Content-Security-Policy":
    "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; frame-src 'none'; frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'none'; manifest-src 'self'",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy":
    "accelerometer=(), autoplay=(), camera=(), display-capture=(), encrypted-media=(), fullscreen=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), midi=(), payment=(), picture-in-picture=(), publickey-credentials-get=(), screen-wake-lock=(), sync-xhr=(), usb=(), xr-spatial-tracking=()",
  "X-Frame-Options": "DENY",
};

const SITE_URL = "https://marcox06551-ship-it.github.io/portfolio/";

// Per-page head metadata for the routes that have their own page folder.
const staticPages = [
  {
    route: "privacy-policy",
    title: "Privacy Policy — Anurag Thakur",
    description:
      "Privacy Policy for the portfolio website of Anurag Thakur. Learn how the site handles visitor data, cookies, external links and contact by email.",
  },
  {
    route: "security",
    title: "Security — Anurag Thakur",
    description:
      "Security page for the portfolio website of Anurag Thakur. Learn about HTTPS, secure hosting, security headers and responsible vulnerability reporting.",
  },
] as const;

function stripMeta(html: string, pattern: RegExp) {
  return html.replace(pattern, "");
}

// GitHub Pages is a static host. Copy index.html to 404.html and to each page
// folder so direct URLs like /portfolio/privacy-policy and /portfolio/security load.
function githubPagesFallback(): Plugin {
  return {
    name: "github-pages-fallback",
    apply: "build",
    closeBundle() {
      const dist = path.resolve(__dirname, "dist");
      const index = path.join(dist, "index.html");
      if (!fs.existsSync(index)) return;
      const shell = fs.readFileSync(index, "utf8");
      fs.writeFileSync(path.join(dist, "404.html"), shell);

      for (const page of staticPages) {
        const url = `${SITE_URL}${page.route}/`;
        let html = shell;
        html = html.replace(/<title>[^<]*<\/title>/, `<title>${page.title}</title>`);
        html = html.replace(
          /<meta\s+name="description"[^>]*>/,
          `<meta\n      name="description"\n      content="${page.description}"\n    />`,
        );
        html = html.replace(
          /<link rel="canonical"[^>]*>/,
          `<link rel="canonical" href="${url}" />`,
        );
        html = html.replace(
          /<meta\s+property="og:title"[^>]*>/,
          `<meta property="og:title" content="${page.title}" />`,
        );
        html = html.replace(
          /<meta\s+property="og:description"[\s\S]*?\/>/,
          `<meta\n      property="og:description"\n      content="${page.description}"\n    />`,
        );
        html = html.replace(
          /<meta\s+property="og:url"[^>]*>/,
          `<meta property="og:url" content="${url}" />`,
        );
        html = stripMeta(
          html,
          /<meta\s+name="twitter:title"[^>]*\s*\/>/,
        );
        html = stripMeta(
          html,
          /<meta\s+name="twitter:description"[^>]*\s*\/>/,
        );
        html = html.replace(
          /<meta\s+name="twitter:card"[^>]*>/,
          `<meta name="twitter:card" content="summary_large_image" />\n    <meta name="twitter:title" content="${page.title}" />\n    <meta\n      name="twitter:description"\n      content="${page.description}"\n    />`,
        );
        const dir = path.join(dist, page.route);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "index.html"), html);
      }
    },
  };
}

export default defineConfig({
  // Repository name from https://github.com/marcox06551-ship-it/portfolio.
  // With a custom domain, set base to "/" and add public/CNAME.
  base: "/portfolio/",
  plugins: [react(), tailwindcss(), githubPagesFallback()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  preview: {
    headers: previewHeaders,
  },
});
