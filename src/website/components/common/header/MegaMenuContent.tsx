import "server-only";

import {
  ArchiveBook, Briefcase, Building4, Buildings, Chart, Code1, Element4, Filter, Gift,
  HeartTick, InfoCircle, Key, Link21, MessageCircle, MessageQuestion, Mobile, People,
  Profile2User, Radar2, ReceiptText, Sms, Verify,
} from "iconsax-react";
import { ButtonLink } from "@/website/components/common/buttons/ButtonLink";
import Heading from "@/website/components/common/typography/Heading";
import Para from "@/website/components/common/typography/Para";
import SubHeading from "@/website/components/common/typography/SubHeading";
import type { MegaMenuContent as Content, MegaMenuIcon } from "@/website/types/header";
import styles from "./MegaMenu.module.css";

const icons: Record<MegaMenuIcon, typeof Element4> = {
  platform: Element4,
  funnel: Filter,
  key: Key,
  mobile: Mobile,
  people: People,
  message: MessageCircle,
  buildings: Buildings,
  developer: Building4,
  agency: Briefcase,
  partners: Link21,
  code: Code1,
  blog: ArchiveBook,
  chart: Chart,
  question: MessageQuestion,
  receipt: ReceiptText,
  info: InfoCircle,
  target: Radar2,
  verify: Verify,
  team: Profile2User,
  culture: HeartTick,
  work: Briefcase,
  life: Gift,
  mail: Sms,
};

export function MegaMenuContent({ content }: { content: Content }) {
  const { groups, promo } = content;
  const singleService = groups.length === 2 && groups[1].links.length === 1;
  const layout = promo || singleService ? "feature" : "balanced";

  return (
    <div className={styles.content} data-layout={layout} data-category={content.id}>
      {groups.map((group) => (
        <div key={group.label}>
          <SubHeading variant="inherit" className={styles.eyebrow}>{group.label}</SubHeading>
          <ul role="list" className={styles.items} data-single={group.links.length === 1 || undefined}>
            {group.links.map(({ label, description, href, icon }) => {
              const Icon = icons[icon];
              return (
                <li key={label}>
                  <a href={href} className={styles.item}>
                    <span className={styles.tile}><Icon size={22} color="currentColor" variant="Linear" aria-hidden="true" /></span>
                    <span className={styles.itemCopy}>
                      <span className={styles.itemTitle}>{label}</span>
                      <span className={styles.itemDescription}>{description}</span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      {promo && (
        <div className={styles.promo}>
          <Heading size="inherit" className={styles.promoTitle}>{promo.title}</Heading>
          <Para variant="inherit" className={styles.promoDescription}>{promo.description}</Para>
          <ButtonLink href={promo.action.href} animateLabel={false} className={`${styles.promoAction} ${promo.tone === "crimson" ? styles.crimsonAction : ""}`}>
            {promo.action.label}
          </ButtonLink>
        </div>
      )}
    </div>
  );
}
