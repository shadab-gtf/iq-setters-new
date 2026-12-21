import "server-only";

import { getImageProps, type ImageProps } from "next/image";

type SiteImageProps = Omit<ImageProps, "onLoad" | "onError" | "onLoadingComplete" | "placeholder" | "preload" | "priority">;

export function SiteImage(input: SiteImageProps) {
  const { props } = getImageProps(input);

  // Next.js supplies the optimized srcset, intrinsic dimensions, and loading attributes.
  // eslint-disable-next-line @next/next/no-img-element
  return <img {...props} alt={input.alt} />;
}
