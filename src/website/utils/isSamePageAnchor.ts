export function isSamePageAnchor(link: HTMLAnchorElement, location: Location) {
  return Boolean(link.hash) && link.origin === location.origin &&
    link.pathname === location.pathname && link.search === location.search;
}
