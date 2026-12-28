import "server-only";

import sanitizeHtml from "sanitize-html";

/** Block elements that rise into view on scroll, like the rest of the site's content. */
const revealBlocks = ["p", "h2", "h3", "h4", "ul", "ol", "blockquote", "figure", "table", "pre"] as const;

const addReveal: sanitizeHtml.Transformer = (tagName, attribs) => ({ tagName, attribs: { ...attribs, "data-rise-reveal": "" } });

const options: sanitizeHtml.IOptions = {
  // Headings start at h2: the page title is the only h1.
  allowedTags: [...revealBlocks, "li", "a", "strong", "b", "em", "i", "u", "s", "mark", "code", "br", "hr", "img", "figcaption", "thead", "tbody", "tr", "th", "td", "sub", "sup", "span"],
  allowedAttributes: {
    a: ["href", "title", "target", "rel"],
    img: ["src", "alt", "width", "height", "loading", "decoding"],
    th: ["scope", "colspan", "rowspan"],
    td: ["colspan", "rowspan"],
    "*": ["data-rise-reveal"],
  },
  allowedSchemes: ["https", "http", "mailto", "tel"],
  allowedSchemesByTag: { img: ["https", "http"] },
  allowProtocolRelative: false,
  // Inline styles, classes, ids and event handlers are all dropped; the page's own styles decide the look.
  transformTags: {
    ...Object.fromEntries(revealBlocks.map((tag) => [tag, addReveal])),
    h1: (_tagName, attribs) => ({ tagName: "h2", attribs: { ...attribs, "data-rise-reveal": "" } }),
    a: (tagName, attribs) => {
      const external = /^https?:\/\//i.test(attribs.href ?? "");
      return {
        tagName,
        attribs: external ? { ...attribs, target: "_blank", rel: "noopener noreferrer" } : { href: attribs.href ?? "", ...(attribs.title ? { title: attribs.title } : {}) },
      };
    },
    img: (tagName, attribs) => ({ tagName, attribs: { ...attribs, loading: "lazy", decoding: "async", alt: attribs.alt ?? "" } }),
  },
};

/**
 * Cleans article HTML before it is rendered with dangerouslySetInnerHTML: an allowlist of tags and attributes,
 * safe URL schemes only, no scripts, styles or event handlers, and external links opened safely.
 */
export function sanitizeArticleHtml(dirty: string) {
  return sanitizeHtml(dirty, options).trim();
}
