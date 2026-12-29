import type { ProductIconName } from "@/website/types/products";

const paths: Record<ProductIconName, React.ReactNode> = {
  // A magnet pulling in people: capturing leads.
  capture: (
    <>
      <path d="M6 13.5 12.5 7a4.6 4.6 0 0 1 6.5 6.5L12.5 20" />
      <path d="M9 16.5l3-3M4.5 15l4.5 4.5M10.5 9l4.5 4.5" />
      <circle cx="17.5" cy="4" r="1.6" />
      <circle cx="21" cy="8.5" r="1.4" />
    </>
  ),
  handshake: (
    <>
      <path d="M2.5 11 6 7.5l3 1 3-2 3.5 1 3.5-1 2.5 3.5" />
      <path d="M6 12.5l4 4c.6.6 1.5.6 2 0l.4-.4M9.5 11l3.5 3.5c.6.6 1.5.6 2 0s.6-1.4 0-2l-3-3M13 9.5l3.6 3.6c.6.6 1.5.6 2 0 .6-.5.6-1.4 0-2L15.5 8" />
      <path d="M2.5 11l3.5 3.5M21.5 10l-3 3" />
    </>
  ),
  people: (
    <>
      <circle cx="12" cy="7" r="2.6" />
      <circle cx="5.5" cy="9" r="2" />
      <circle cx="18.5" cy="9" r="2" />
      <path d="M7.5 19a4.5 4.5 0 0 1 9 0M2 18a3.5 3.5 0 0 1 4.5-3.3M22 18a3.5 3.5 0 0 0-4.5-3.3" />
    </>
  ),
  chat: (
    <>
      <path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.3-1.1A8.5 8.5 0 1 0 12 3.5Z" />
      <path d="M9.2 8.5c-.4 0-.8.5-.8 1.1 0 1.9 2.3 4.6 4.8 5.3.9.2 1.6-.3 1.8-1l-1.5-1-.9.7c-1-.4-2-1.4-2.4-2.4l.7-.9-1-1.6c-.2-.1-.4-.2-.7-.2Z" />
    </>
  ),
};

export function ProductIcon({ name, className }: { name: ProductIconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {paths[name]}
    </svg>
  );
}
