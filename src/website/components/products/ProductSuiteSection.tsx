import { Card } from "@/website/components/common/Card";
import OverviewHeader from "@/website/components/common/typography/OverviewHeader";
import { ProductIcon } from "@/website/components/products/ProductIcon";
import type { ProductCard, ProductPreview, ProductSuiteContent } from "@/website/types/products";

const spans = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];
const positive = "text-[#0B7A47]";

function Preview({ preview }: { preview: ProductPreview }) {
  switch (preview.kind) {
    case "rows":
      return (
        <ul role="list" className="grid gap-2.5 rounded-[var(--figma-radius-16)] bg-white p-3 shadow-[0_1px_20px_var(--figma-shadow-05)] sm:p-5">
          {preview.rows.map((row) => (
            <li key={row.label} data-rise-item className="flex items-center justify-between gap-4 rounded-[var(--figma-radius-10)] bg-red-tint px-5 py-4 text-sm/5">
              <span className="text-ink">{row.label}</span>
              <span className={row.tone === "positive" ? `font-medium ${positive}` : "text-muted"}>{row.value}</span>
            </li>
          ))}
        </ul>
      );
    case "checklist":
      return (
        <ul role="list" className="grid gap-4 rounded-[var(--figma-radius-16)] bg-red-tint p-6 sm:p-7">
          {preview.items.map((item) => (
            <li key={item.label} data-rise-item className="flex items-center gap-4 text-sm/5 text-ink">
              <span className={`grid size-5 shrink-0 place-items-center rounded-full ${item.done ? "bg-brand-action text-white" : "border-[1.5px] border-brand-action"}`}>
                {item.done && <svg viewBox="0 0 12 12" className="size-3" aria-hidden="true"><path d="M2.5 6.2l2.3 2.3 4.7-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>}
              </span>
              {item.label}
              <span className="sr-only">{item.done ? "(done)" : "(next)"}</span>
            </li>
          ))}
        </ul>
      );
    case "chips":
      return (
        <ul role="list" className="flex max-w-[440px] flex-wrap gap-4">
          {preview.items.map((item) => (
            <li key={item} data-rise-item className="rounded-[var(--figma-radius-10)] bg-red-tint px-6 py-3.5 text-sm/5 text-ink shadow-[0_1px_10px_var(--figma-shadow-05)]">
              {item}
            </li>
          ))}
        </ul>
      );
    case "chat":
      return (
        <ul role="list" className="grid gap-3 rounded-[var(--figma-radius-16)] bg-[#EFEAE2] p-5 sm:p-7">
          {preview.messages.map((message) => (
            <li
              key={message.text}
              data-rise-item
              className={`max-w-[85%] rounded-[var(--figma-radius-8)] px-5 py-3 text-sm/5 text-ink ${message.from === "business" ? "justify-self-end bg-[#D9FDD3]" : "justify-self-start bg-white"}`}
            >
              {message.text}
            </li>
          ))}
        </ul>
      );
  }
}

function ProductTile({ product, index }: { product: ProductCard; index: number }) {
  const mint = product.tone === "mint";
  return (
    <Card
      as="li"
      data-rise-reveal
      className={`group/product relative flex flex-col border p-[clamp(24px,2.6vw,40px)] transition-[border-color,box-shadow] duration-300 [--card-radius:var(--figma-radius-20)] focus-within:border-[color-mix(in_srgb,var(--figma-red)_40%,transparent)] hover:border-[color-mix(in_srgb,var(--figma-red)_40%,transparent)] hover:shadow-[0_8px_40px_var(--figma-shadow-05)] motion-reduce:transition-none ${spans[index]} ${
        mint ? "border-[#DCEFE4] bg-[#F3FBF6]" : "border-(--figma-stat-art-border) bg-page"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <span
          className={`grid size-12 place-items-center rounded-[var(--figma-radius-10)] transition-colors duration-300 motion-reduce:transition-none ${
            mint ? "bg-[#0E7A3E] text-white" : "bg-red-tint text-brand-red-text group-hover/product:bg-brand-action group-hover/product:text-white group-focus-within/product:bg-brand-action group-focus-within/product:text-white"
          }`}
        >
          <ProductIcon name={product.icon} className="size-7" />
        </span>
        <p className="flex items-center gap-3 pt-3 text-[11px]/4 tracking-[1.2px] text-ink uppercase">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-brand-red" />
          {product.tag}
        </p>
      </div>
      <h3 className="mt-8 text-[clamp(24px,2.3vw,34px)]/[1.2] font-medium tracking-[-0.01em] text-ink transition-colors duration-300 group-hover/product:text-brand-red-text group-focus-within/product:text-brand-red-text motion-reduce:transition-none">
        {product.name}
      </h3>
      <p className="mt-5 max-w-[540px] text-[15px]/[25px] font-light text-ink/80">{product.description}</p>
      <div className="mt-8 mb-10">
        <Preview preview={product.preview} />
      </div>
      <a
        href={product.link.href}
        className="mt-auto inline-flex items-center gap-3 self-start text-base/6 font-medium text-ink after:absolute after:inset-0 after:rounded-[inherit] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-brand-red"
      >
        {product.link.label}
        <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 text-brand-red transition-transform duration-300 group-hover/product:translate-x-0.5 group-hover/product:-translate-y-0.5 motion-reduce:transition-none">
          <path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </Card>
  );
}

export default function ProductSuiteSection({ content }: { content: ProductSuiteContent }) {
  return (
    <section id="products" aria-labelledby="products-heading" className="bg-page py-[clamp(60px,6.95vw,100px)]">
      <div className="site-container">
        <OverviewHeader id="products-heading" accent={content.accent} title={content.title} description={content.description} variant="compact" />
        <ul role="list" className="mx-auto mt-[clamp(40px,4.2vw,60px)] grid max-w-[1240px] gap-[clamp(16px,1.4vw,20px)] md:grid-cols-2 lg:grid-cols-12">
          {content.products.map((product, index) => <ProductTile key={product.name} product={product} index={index} />)}
        </ul>
      </div>
    </section>
  );
}
