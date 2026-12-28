import { careersHref } from "@/website/services/data/siteLinks";
import type { CareersContent, CultureIntroContent, CultureValuesContent, MomentsContent } from "@/website/types/culture";
import type { HeroSectionData } from "@/website/types/hero";

const photo = (name: string) => `/design/culture/${name}.webp`;

export const cultureHeroContent: HeroSectionData = {
  eyebrow: "Life and Culture",
  title: {
    start: "A Culture of",
    accent: "Innovation",
    afterAccent: ",",
    end: "Teamwork and a Little Fun.",
  },
  description: "How we work together, what we value, and how we celebrate as a team.",
};

export const cultureIntroContent: CultureIntroContent = {
  accent: "More than",
  title: "a place to work",
  description:
    "iQSetters is a community where people speak openly, respect one another and never stop learning. When something gets hard we take it on together, and when it works, we celebrate together.",
  stats: [
    { value: "2019", label: "Founded, for real estate only" },
    { value: "3 offices", label: "Noida, Gurgaon and Edinburgh" },
    { value: "500+", label: "Clients trust IQSetters" },
  ],
  photos: [
    { src: photo("culture-team"), width: 1194, height: 736, alt: "The iQSetters team together at the office" },
    { src: photo("culture-office"), width: 607, height: 343, alt: "Teammates working through a problem at a laptop" },
    { src: photo("culture-gifts"), width: 607, height: 343, alt: "Two colleagues holding festival gifts at the office" },
  ],
};

export const cultureValuesContent: CultureValuesContent = {
  accent: "What we value",
  title: "every day",
  description: "Four things that shape how the team works, every day.",
  photo: { src: photo("culture-office-portrait"), width: 560, height: 722, alt: "Three teammates reviewing work together at a desk" },
  values: [
    {
      title: "Inclusion and diversity",
      description:
        "People from different backgrounds see problems differently. We make room for all of them, because that is where new ideas come from.",
    },
    {
      title: "Balance between work and life",
      description: "We look after how our team is doing outside the office as much as inside it.",
    },
    {
      title: "Flexible work schedules",
      description: "Work hours that fit around life, in a supportive place that recognises good work.",
    },
    {
      title: "Passion for excellence",
      description: "A shared standard for doing the job properly, so what we deliver to clients is work we are proud of.",
    },
  ],
};

export const momentsContent: MomentsContent = {
  accent: "Moments we've",
  title: "celebrated",
  allLabel: "All",
  categories: [
    { id: "festivals", label: "Festivals" },
    { id: "birthdays", label: "Cakes and birthdays" },
    { id: "awards", label: "Gifts and awards" },
    { id: "team", label: "Team time" },
  ],
  photos: [
    { category: "festivals", src: photo("moment-holi"), width: 574, height: 501, alt: "The team covered in colour after Holi" },
    { category: "birthdays", src: photo("moment-birthday"), width: 575, height: 501, alt: "Colleagues at a birthday celebration with balloons and cake" },
    { category: "team", src: photo("moment-dinner"), width: 574, height: 501, alt: "The team out for dinner together" },
    { category: "awards", src: photo("culture-gifts"), width: 607, height: 343, alt: "Two colleagues holding festival gifts" },
    { category: "team", src: photo("culture-team"), width: 1194, height: 736, alt: "The whole team gathered for a group photo" },
    { category: "team", src: photo("culture-office"), width: 607, height: 343, alt: "Teammates working through a problem together" },
  ],
};

export const careersContent: CareersContent = {
  title: "Want to work with us?",
  description: "See the roles we are hiring for, or send us your CV.",
  action: { label: "See open roles", href: careersHref },
};
