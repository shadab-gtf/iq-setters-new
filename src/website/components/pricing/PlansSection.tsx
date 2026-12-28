import PlanCard from "@/website/components/pricing/PlanCard";
import type { PlansContent, PricingPlan } from "@/website/types/pricing";

const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/**
 * Six-column grid from 1280px: standard plans take two columns, featured and custom plans three.
 * Between 768px and 1280px it is two columns and wide plans take the full row; an odd last
 * standard plan does too, so no card is left alone half-width.
 */
function columnSpan(plan: PricingPlan, isOddLastStandard: boolean) {
  if (plan.tier !== "standard") return "md:col-span-2 xl:col-span-3";
  return isOddLastStandard ? "md:col-span-2 xl:col-span-2" : "xl:col-span-2";
}

export default function PlansSection({ content }: { content: PlansContent }) {
  const standard = content.plans.filter((plan) => plan.tier === "standard");
  const lastStandard = standard.length % 2 === 1 ? standard.at(-1) : undefined;

  return (
    <section id="plans" aria-labelledby="plans-heading" className="bg-white py-[clamp(60px,8.33vw,120px)]">
      <div className="site-container">
        <h2 id="plans-heading" className="sr-only">{content.title}</h2>
        {/* A radio group: one Tab stop, arrow keys move the selection between plans. */}
        <fieldset className="min-w-0">
          <legend className="sr-only">Choose a plan</legend>
          <ul role="list" className="grid gap-6 md:grid-cols-2 xl:grid-cols-6">
          {content.plans.map((plan) => (
            <li key={plan.name} data-rise-reveal className={columnSpan(plan, plan === lastStandard)}>
              <PlanCard plan={plan} id={`plan-${slug(plan.name)}`} selectName="plan" selected={plan.tier === "featured"} />
            </li>
          ))}
          </ul>
        </fieldset>
        <p data-rise-reveal className="mt-8 text-[13px]/5 text-muted">{content.footnote}</p>
      </div>
    </section>
  );
}
