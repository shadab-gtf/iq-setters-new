import type { ComponentPropsWithoutRef } from "react";

export function RevealGroup(props: ComponentPropsWithoutRef<"div">) {
  return <div {...props} data-text-reveal-group />;
}
