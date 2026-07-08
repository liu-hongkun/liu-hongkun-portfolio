import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Resolves a path under /public (e.g. "/images/foo.jpg") to a URL that
 * respects Vite's configured `base`. This is required for GitHub Pages
 * project sites, which are served from a subpath like
 * "https://user.github.io/repo-name/" rather than the domain root —
 * a hardcoded "/images/foo.jpg" would otherwise resolve to
 * "https://user.github.io/images/foo.jpg" and 404.
 */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL ?? "/"
  const cleanBase = base.endsWith("/") ? base : `${base}/`
  const cleanPath = path.startsWith("/") ? path.slice(1) : path
  return `${cleanBase}${cleanPath}`
}
