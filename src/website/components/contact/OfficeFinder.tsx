"use client";

import { useState } from "react";
import { ContactIcon } from "@/website/components/contact/ContactIcon";
import type { ContactOffice } from "@/website/types/contact";

interface OfficeFinderProps {
  offices: readonly ContactOffice[];
  directionsLabel: string;
}

const directionsHref = (address: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
const embedSrc = (address: string) => `https://maps.google.com/maps?q=${encodeURIComponent(address)}&z=15&output=embed`;

/**
 * Office cards with a map underneath. Choosing a card makes it the active one and shows that office on the map.
 * Each office's map loads the first time it's chosen and then stays mounted, so switching back is instant and
 * the change is a crossfade rather than a reload. Nothing from Google loads until the map is near the screen.
 */
export function OfficeFinder({ offices, directionsLabel }: OfficeFinderProps) {
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState<ReadonlySet<number>>(() => new Set([0]));
  const current = offices[active];

  function choose(index: number) {
    setActive(index);
    setLoaded((seen) => (seen.has(index) ? seen : new Set(seen).add(index)));
  }

  return (
    <>
      <ul role="list" aria-label="Choose an office to show on the map" className="mt-[clamp(28px,3vw,44px)] grid gap-4 md:grid-cols-3 lg:gap-5">
        {offices.map((office, index) => {
          const selected = index === active;
          return (
            <li
              key={office.city}
              data-rise-reveal
              data-selected={selected || undefined}
              className="group/office relative flex flex-col rounded-[var(--figma-radius-20)] border border-(--figma-stat-border) bg-white p-[clamp(22px,2.3vw,32px)] transition-[border-color,box-shadow,translate,background-color] duration-300 hover:border-(--figma-red-20) has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-navy data-selected:border-brand-red data-selected:shadow-[0_18px_40px_-28px_rgb(228_44_0/0.45)] motion-reduce:transition-none"
            >
              <span className="flex items-start justify-between gap-4">
                <span className="grid size-12 place-items-center rounded-[var(--figma-radius-10)] bg-red-tint text-brand-red transition-colors duration-300 group-data-selected/office:bg-brand-red group-data-selected/office:text-white motion-reduce:transition-none">
                  <ContactIcon name={office.icon} className="size-5" />
                </span>
                <span
                  className={`rounded-pill px-2.5 py-1 text-[11px]/4 tracking-[0.5px] uppercase ${office.primary ? "bg-red-tint text-brand-red-text" : "bg-page text-muted"}`}
                >
                  {office.badge}
                </span>
              </span>
              <h3 className="mt-5 text-[clamp(24px,2.2vw,32px)]/[1.2] font-normal tracking-[-0.01em] text-ink">
                {/* The whole card picks the office; the directions link sits above this layer. */}
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => choose(index)}
                  className="cursor-pointer text-left outline-none after:absolute after:inset-0 after:rounded-[var(--figma-radius-20)] after:content-['']"
                >
                  {office.city}
                  <span className="sr-only">, show on map</span>
                </button>
              </h3>
              <address className="mt-3 text-[14px]/6 font-light text-muted not-italic">{office.address}</address>
              <a
                href={directionsHref(office.address)}
                target="_blank"
                rel="noopener noreferrer"
                className="group/action relative z-10 mt-auto inline-flex items-center gap-2 self-start rounded-sm pt-6 text-[12px]/5 tracking-[1px] text-brand-red-text uppercase focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
              >
                {directionsLabel}
                <span className="sr-only"> to our {office.city} office (opens Google Maps in a new tab)</span>
                <ContactIcon name="external" className="size-4 transition-transform duration-300 group-hover/action:translate-x-0.5 group-hover/action:-translate-y-0.5 motion-reduce:transition-none" />
              </a>
            </li>
          );
        })}
      </ul>

      <div data-rise-reveal className="relative mt-[clamp(24px,2.8vw,40px)] aspect-[4/3] overflow-clip rounded-[var(--figma-radius-20)] border border-(--figma-stat-border) bg-page sm:aspect-[16/9] lg:aspect-[1280/460]">
        {/* Placeholder grid while a map loads. */}
        <div aria-hidden="true" className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle,rgb(0_35_75/0.08)_1px,transparent_1.5px)] bg-size-[24px_24px]">
          <span className="grid size-14 place-items-center rounded-full bg-white text-brand-red shadow-[0_8px_24px_-12px_rgb(0_35_75/0.3)]">
            <ContactIcon name="pin" className="size-6" />
          </span>
        </div>
        {offices.map((office, index) =>
          loaded.has(index) ? (
            <iframe
              key={office.city}
              title={`Map of our ${office.city} office`}
              src={embedSrc(office.address)}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              aria-hidden={index !== active || undefined}
              tabIndex={index === active ? undefined : -1}
              className={`absolute inset-0 size-full border-0 transition-opacity duration-500 motion-reduce:transition-none ${index === active ? "opacity-100" : "pointer-events-none opacity-0"}`}
            />
          ) : null,
        )}
        <p className="sr-only" aria-live="polite">
          Showing {current.city} on the map
        </p>
      </div>
    </>
  );
}
