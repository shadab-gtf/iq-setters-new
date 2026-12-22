export function RevealWords({ children }: { children: string }) {
  return children.split(/(\s+)/u).map((part, index) => (
    !part || /^\s+$/u.test(part) ? part : (
      <span key={index} className="inline-block max-w-full" data-text-reveal-word>{part}</span>
    )
  ));
}
