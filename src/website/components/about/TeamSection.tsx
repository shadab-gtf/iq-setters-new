import { SiteImage } from "@/website/components/common/SiteImage";
import AboutWave from "@/website/components/about/AboutWave";
import OverviewHeader from "@/website/components/common/typography/OverviewHeader";
import type { TeamContent } from "@/website/types/about";

export default function TeamSection({ content }: { content: TeamContent }) {
  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="relative isolate overflow-clip bg-page pt-[clamp(60px,6.95vw,100px)] pb-[clamp(60px,6vw,86px)]"
    >
      <AboutWave className="top-[31%] -left-[11%] w-[121%] opacity-15" />
      <div className="site-container">
        <OverviewHeader
          id="team-heading"
          title={content.title}
          accent={content.accent}
          accentPosition="last"
          description={content.description}
          variant="compact"
          inline
        />
        {/* Photos are 248×282 in the design and never grow past that; on narrower screens they shrink at the same ratio.
            Below lg the two columns are centred; on desktop the 1st and 3rd photos sit 100px lower than the 2nd and 4th. */}
        <ul className="mt-[clamp(40px,4.7vw,68px)] grid grid-cols-[repeat(2,minmax(0,248px))] justify-center gap-x-[clamp(16px,5.55vw,80px)] gap-y-10 lg:grid-cols-[repeat(4,minmax(0,248px))] lg:justify-start" role="list">
          {content.members.map((member, index) => (
            <li key={`${member.name}-${index}`} className="min-w-0 lg:odd:mt-[100px]">
              {/* On scroll the photo opens from the bottom edge up to its full height (see observe-clip-reveal). */}
              <div data-clip-reveal="zoom" className="overflow-clip">
                <SiteImage
                  src={member.photo.src}
                  alt={`${member.name}, ${member.role}`}
                  width={member.photo.width}
                  height={member.photo.height}
                  sizes="(min-width: 560px) 248px, 45vw"
                  className="block aspect-[248/282] w-full object-cover"
                  style={{ objectPosition: member.focus }}
                />
              </div>
              <div data-text-reveal-group>
                <p data-text-reveal="copy" className="mt-[17px] px-3.5 text-xl/[26px] font-medium text-brand-red-text">{member.name}</p>
                <p data-text-reveal="copy" className="mt-1 px-3.5 text-xs/4 tracking-[0.5px] text-ink">{member.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
