import { ButtonLink } from "@/website/components/common/buttons/ButtonLink";
import type { ButtonVariant } from "@/website/components/common/buttons/buttonStyles";
import { PricingIcon } from "@/website/components/pricing/PricingIcon";
import type { PricingPlan, PricingTier } from "@/website/types/pricing";

const tierStyles: Record<PricingTier, { card: string; name: string; note: string; seats: string; button: ButtonVariant }> = {
  standard: {
    card: "bg-white",
    name: "text-ink",
    note: "text-muted",
    seats: "bg-page text-ink",
    button: "outline",
  },
  featured: {
    card: "bg-white",
    name: "text-brand-red-text",
    note: "text-brand-red-text",
    seats: "bg-red-tint text-brand-red-text",
    button: "primary",
  },
  custom: {
    card: "bg-page",
    name: "text-ink",
    note: "text-muted",
    seats: "bg-white text-ink",
    button: "outline",
  },
};

/**
 * One plan. The card queries its own width: narrow cards stack everything in one column,
 * and from 34rem wide the price and button sit on the left with the features on the right.
 * The same card therefore fits a third of a row, half a row or a full row without extra props.
 *
 * The card is also a native radio: clicking anywhere on it (or arrow keys within the group) selects
 * the plan, and CSS alone draws the red edge, so selection needs no JavaScript. The 2px selected
 * edge is a 1px border plus a 1px inset shadow, so switching plans never shifts the layout.
 */
export default function PlanCard({
  plan,
  id,
  selectName,
  selected = false,
}: {
  plan: PricingPlan;
  id: string;
  /** Radio group name shared by every card in the list. */
  selectName: string;
  /** Selected on first render. */
  selected?: boolean;
}) {
  const style = tierStyles[plan.tier];
  const nameId = `${id}-name`;
  const inputId = `${id}-select`;

  return (
    <div className="group/plan relative isolate h-full">
      <input type="radio" name={selectName} id={inputId} value={id} defaultChecked={selected} aria-labelledby={nameId} className="peer sr-only" />
    <article
      aria-labelledby={nameId}
      className={`@container relative h-full rounded-[var(--figma-radius-20)] border border-(--figma-stat-border) transition-[border-color,box-shadow] duration-200 ease-out group-hover/plan:border-brand-red peer-checked:border-brand-red peer-checked:shadow-[inset_0_0_0_1px_var(--figma-red)] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-brand-action motion-reduce:transition-none ${style.card}`}
    >
      {/* Covers the card so a click anywhere selects it; the button sits above it. */}
      <label htmlFor={inputId} aria-hidden="true" className="absolute inset-0 z-10 cursor-pointer rounded-[inherit]" />
      <div
        className={`grid h-full grid-rows-[auto_1fr_auto_auto] p-[clamp(24px,2.5vw,32px)] [grid-template-areas:'head'_'features'_'fees'_'cta'] @min-[34rem]:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] @min-[34rem]:grid-rows-[1fr_auto] @min-[34rem]:gap-x-[clamp(32px,3.5vw,48px)] @min-[34rem]:[grid-template-areas:'head_features'_'cta_fees']`}
      >
        <div className="[grid-area:head]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-4">
            <h3 id={nameId} className={`text-lg/[26px] font-normal tracking-[0.2px] ${style.name}`}>{plan.name}</h3>
            {plan.badge && (
              <span className="rounded-pill bg-red-tint px-2.5 py-1 text-[11px]/4 tracking-[0.6px] text-brand-red-text uppercase">{plan.badge}</span>
            )}
            {/* Beside the name on narrow cards without a badge, otherwise on its own line. */}
            <p className={plan.badge ? "basis-full" : `ml-auto @min-[34rem]:ml-0 @min-[34rem]:basis-full`}>
              <span className={`inline-block rounded-pill px-3.5 py-1.5 text-[13px]/5 ${style.seats}`}>{plan.seats}</span>
            </p>
          </div>
          <p className="mt-7 flex flex-wrap items-baseline gap-x-2">
            <span className="text-[clamp(34px,3.1vw,44px)]/none font-medium tracking-[-0.03em] text-ink">{plan.price}</span>
            {plan.period && <span className="text-[13px] text-muted">/ {plan.period}</span>}
          </p>
          <p className={`mt-4 text-[13px]/5 ${style.note}`}>{plan.note}</p>
        </div>

        <ul
          role="list"
          className={`mt-8 grid content-start gap-4 border-t border-(--figma-stat-border) pt-8 [grid-area:features] @min-[34rem]:mt-0 @min-[34rem]:border-t-0 @min-[34rem]:pt-0`}
        >
          {plan.features.map((feature) => (
            <li key={feature} data-rise-item className="flex gap-3 text-sm/[22px] text-ink">
              <PricingIcon name="check" className="mt-[3px] size-4 shrink-0 text-brand-red" />
              {feature}
            </li>
          ))}
        </ul>

        <dl className={`mt-10 grid gap-2.5 border-(--figma-stat-border) text-[13px]/5 [grid-area:fees] @min-[34rem]:mt-8 @min-[34rem]:border-t @min-[34rem]:pt-8`}>
          {plan.fees.map((fee) => (
            <div key={fee.label} className="flex justify-between gap-4">
              <dt className="text-muted">{fee.label}</dt>
              <dd className="text-ink tabular-nums">{fee.amount}</dd>
            </div>
          ))}
        </dl>

        <div className="relative z-20 mt-8 [grid-area:cta] @min-[34rem]:self-end">
          <ButtonLink
            href={plan.action.href}
            variant={style.button}
            aria-describedby={nameId}
            className={`w-full @min-[34rem]:w-auto @min-[34rem]:min-w-[min(100%,15rem)]`}
          >
            {plan.action.label}
          </ButtonLink>
        </div>
      </div>
    </article>
    </div>
  );
}
