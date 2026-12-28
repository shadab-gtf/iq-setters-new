/**
 * Returns the page path of an internal link ("/about" for "/about#team"),
 * or null for external links and same-page anchors such as "/#faq".
 */
export function pagePath(href: string): string | null {
  if (!href.startsWith("/") || href.startsWith("//")) return null;
  const path = href.split(/[?#]/)[0].replace(/\/+$/, "");
  return path === "" ? null : path;
}

/** True when the current pathname is one of the given page paths, or a page below one. */
export function isActivePath(pathname: string, paths: readonly string[] | undefined) {
  if (!paths?.length) return false;
  const current = pathname.replace(/\/+$/, "");
  return paths.some((path) => current === path || current.startsWith(`${path}/`));
}
