// GitHub Pages serves the site under a repository sub-path (see `base` in vite.config.ts).
export const BASE_URL = import.meta.env.BASE_URL;

/** Turn a public asset path such as "/images/a.png" into a URL that includes the base path. */
export function withBase(path: string) {
  const clean = path.startsWith("/") ? path.slice(1) : path;
  return `${BASE_URL}${clean}`;
}

/** Remove the base path from window.location.pathname so routes match "/", "/privacy-policy" and "/security". */
export function stripBase(pathname: string) {
  const baseNoSlash = BASE_URL.replace(/\/$/, "");
  if (baseNoSlash && pathname === baseNoSlash) return "/";
  if (pathname.startsWith(BASE_URL)) return pathname.slice(BASE_URL.length - 1);
  return pathname;
}

/** True when the current page is the home page. */
export function isHomePath(pathname: string) {
  return stripBase(pathname).replace(/\/+$/, "") === "";
}
