import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { blogPosts } from "@/website/services/blog/data/blogData";
import { comingSoonContent } from "@/website/services/data/comingSoonData";
import { footerContent, headerContent } from "@/website/services/data/layoutData";
import { notFoundContent } from "@/website/services/data/notFoundData";
import { enquiryContent } from "@/website/services/enquiry/data/enquiryData";

const appDir = join(process.cwd(), "src", "app", "(website)");

/** Every static route under the website group: folders holding a page.tsx, skipping dynamic segments. */
function staticRoutes(dir = appDir, base = ""): string[] {
  const routes: string[] = [];
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (!statSync(path).isDirectory()) {
      if (entry === "page.tsx") routes.push(base || "/");
      continue;
    }
    if (entry.startsWith("[")) continue;
    // Route groups like (marketing) don't add a URL segment.
    routes.push(...staticRoutes(path, entry.startsWith("(") ? base : `${base}/${entry}`));
  }
  return routes;
}

const comingSoon = comingSoonContent.pages.map((page) => page.href);
const known = new Set([...staticRoutes(), ...comingSoon, ...blogPosts.map((post) => `/blogs/${post.slug}`)]);

/** Every href the shared chrome and fallback pages can send someone to. */
function allLinks() {
  const links: { where: string; href: string }[] = [];
  const add = (where: string, href: string | undefined) => href && links.push({ where, href });

  add("header home", headerContent.homeHref);
  add("header schedule", headerContent.schedule.href);
  for (const item of headerContent.navigation) {
    if ("href" in item) add(`header ${item.label}`, item.href);
    else {
      for (const group of item.menu.groups) for (const link of group.links) add(`header ${item.label} > ${link.label}`, link.href);
      add(`header ${item.label} promo`, item.menu.promo?.action.href);
    }
  }
  add("footer home", footerContent.homeHref);
  for (const group of footerContent.groups) for (const entry of group.entries) add(`footer ${group.name} > ${entry.label}`, entry.href);
  for (const entry of footerContent.policies) add(`footer policy ${entry.label}`, entry.href);
  for (const entry of footerContent.social) add(`footer social ${entry.label}`, entry.href);
  add("coming soon primary", comingSoonContent.primary.href);
  add("coming soon secondary", comingSoonContent.secondary.href);
  for (const link of comingSoonContent.suggestions) add(`coming soon > ${link.label}`, link.href);
  for (const link of notFoundContent.suggestions) add(`404 > ${link.label}`, link.href);
  add("enquiry phone", enquiryContent.intro.phone.href);
  add("enquiry privacy", enquiryContent.form.consent.link.href);
  return links;
}

describe("site links", () => {
  it("finds the pages and links it is meant to check", () => {
    expect(known.size).toBeGreaterThan(10);
    expect(allLinks().length).toBeGreaterThan(30);
  });

  it.each(allLinks())("$where → $href resolves", ({ href }) => {
    if (/^(mailto:|tel:|https?:\/\/)/.test(href)) {
      expect(href).not.toMatch(/\s/);
      return;
    }
    expect(href.startsWith("/"), "internal links should be root-relative").toBe(true);
    const path = href.split(/[?#]/)[0] || "/";
    expect(known.has(path), `${path} is not a page or a coming-soon page`).toBe(true);
  });

  it("coming-soon pages never shadow a real page", () => {
    const real = new Set(staticRoutes());
    expect(comingSoon.filter((href) => real.has(href))).toEqual([]);
  });

  it("coming-soon pages are unique", () => {
    expect(new Set(comingSoon).size).toBe(comingSoon.length);
  });
});
