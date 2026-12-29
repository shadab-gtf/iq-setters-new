import type { SuggestionLink } from "@/website/types/comingSoon";

interface SuggestionLinksProps {
  id: string;
  title: string;
  links: readonly SuggestionLink[];
}

/** A row of other pages to go to, divided by hairlines; used where a page can't give people what they came for. */
export function SuggestionLinks({ id, title, links }: SuggestionLinksProps) {
  return (
    <nav aria-labelledby={id} className="mt-[clamp(56px,7vw,104px)] w-full max-w-[1120px] text-left">
      <h2 id={id} className="text-[15px]/6 font-normal text-muted">
        {title}
      </h2>
      <ul role="list" className="mt-4 grid border-t border-(--figma-stat-border) sm:grid-cols-2 lg:grid-cols-4">
        {links.map((link) => (
          <li key={link.href} className="border-b border-(--figma-stat-border) lg:border-b-0 lg:not-first:border-l sm:max-lg:even:border-l">
            <a href={link.href} className="group/suggestion block rounded-sm px-1 py-5 sm:px-5 lg:py-6">
              <span className="block text-[clamp(17px,1.35vw,19px)]/[1.4] text-ink transition-colors duration-200 group-hover/suggestion:text-brand-red-text motion-reduce:transition-none">
                {link.label}
              </span>
              <span className="mt-1 block text-[14px]/5 font-light text-muted">{link.description}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
