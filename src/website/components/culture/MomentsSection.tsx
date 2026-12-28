import { RevealGroup } from "@/website/components/common/motion/RevealGroup";
import { SiteImage } from "@/website/components/common/SiteImage";
import LeadHeading from "@/website/components/common/typography/LeadHeading";
import { MomentsGallery } from "@/website/components/culture/MomentsGallery";
import type { MomentsContent } from "@/website/types/culture";

export default function MomentsSection({ content }: { content: MomentsContent }) {
  const items = content.photos.map((photo, index) => ({
    id: `${photo.category}-${index}`,
    category: photo.category,
    image: (
      <SiteImage
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes="(min-width: 1440px) 410px, (min-width: 1024px) 31vw, (min-width: 640px) 50vw, 100vw"
        className="block size-full object-cover"
      />
    ),
  }));

  return (
    <section id="moments" aria-labelledby="moments-heading" className="bg-white pb-[clamp(60px,8.33vw,120px)]">
      <div className="site-container">
        <RevealGroup>
          <LeadHeading id="moments-heading" accent={content.accent} title={content.title} />
        </RevealGroup>
        <MomentsGallery allLabel={content.allLabel} categories={content.categories} items={items} label="Filter moments" />
      </div>
    </section>
  );
}
