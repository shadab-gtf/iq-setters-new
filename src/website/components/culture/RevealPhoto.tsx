import { SiteImage } from "@/website/components/common/SiteImage";
import type { CulturePhoto } from "@/website/types/culture";

interface RevealPhotoProps {
  photo: CulturePhoto;
  sizes: string;
  className?: string;
}

/**
 * A rounded photo that opens from its bottom edge to full height as it scrolls in, settling from a slight zoom
 * (`data-clip-reveal="zoom"`). The observer watches the parent, so give the photo its own layout slot.
 */
export default function RevealPhoto({ photo, sizes, className }: RevealPhotoProps) {
  return (
    <div data-clip-reveal="zoom" className={["overflow-clip rounded-[var(--figma-radius-20)] bg-page", className].filter(Boolean).join(" ")}>
      <SiteImage
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes={sizes}
        className="block size-full object-cover"
      />
    </div>
  );
}
