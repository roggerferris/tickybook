// Resolves a root-relative path (e.g. "/assets/img/tours/x.jpg") against
// Vite's BASE_URL, so the same JSON data and source code work whether the
// site is deployed at a domain root (Hostinger) or under a subpath
// (GitHub Pages project sites, e.g. /tickybook/).
export function withBase(path) {
  if (!path) return path
  if (!path.startsWith('/')) return path
  const base = import.meta.env.BASE_URL || '/'
  return base.endsWith('/') ? base + path.slice(1) : base + path
}
