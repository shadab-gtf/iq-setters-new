import type {
  ClientsContent,
  MissionContent,
  TeamContent,
  ValuesContent,
} from "@/website/types/about";
import type { HeroSectionData } from "@/website/types/hero";
import type { TechnologyContent } from "@/website/types/technology";
import { demoHref } from "../../data/siteLinks";
import { technologyContent } from "../../home/data/sectionData";

const asset = (name: string) => `/design/about/${name}`;

export const aboutHeroContent: HeroSectionData = {
  eyebrow: "About Us",
  title: {
    start: "Shaping the",
    accent: "Future of Real Estate",
    end: "with Vision and Innovation",
  },
  description:
    "At IQSetters, we combine visionary thinking and intelligent design to create distinctive landmarks that inspire progress and deliver lasting value.",
};

/** Same stats as the homepage, without the "Know More" action. */
export const aboutTechnologyContent: TechnologyContent = {
  ...technologyContent,
  action: undefined,
};

export const clientsContent: ClientsContent = {
  accent: "Verified Client",
  title: "Organizations",
  description:
    "Since 2019, IQSetters has helped builders, developers and real estate sales organizations standardize lead management and post-sales execution.",
  logos: [
    { name: "Equity Planners", src: asset("client-equity-planners.webp"), width: 116, height: 47 },
    { name: "Invest Bloom", src: asset("client-invest-bloom.webp"), width: 163, height: 46 },
    { name: "Andromeda", src: asset("client-andromeda.webp"), width: 71, height: 47 },
  ],
};

export const valuesContent: ValuesContent = {
  accent: "Trusted Technology",
  title: "for Real Estate Operations.",
  description:
    "Since 2019, IQSetters has helped builders, developers and real estate sales organizations standardize lead management and post-sales execution.",
  items: [
    {
      title: "Expertise that Sparks Creativity",
      description:
        "Our skilled engineers, architects and designers leverage the latest technologies to deliver innovative and efficient solutions.",
      icon: asset("icon-value-creativity.svg"),
    },
    {
      title: "Transparent Communication",
      description:
        "We ensure transparent communication at every stage, keeping you informed and empowered to make confident decisions.",
      icon: asset("icon-value-communication.svg"),
    },
    {
      title: "Agile Development Methodology",
      description:
        "Our agile development approach ensures flexibility, adaptability and timely delivery as your project needs evolve.",
      icon: asset("icon-value-agile.svg"),
    },
    {
      title: "Security and Compliance",
      description:
        "We prioritize security and industry compliance, ensuring your data and intellectual property remain confidential and protected.",
      icon: asset("icon-value-security.svg"),
    },
    {
      title: "Long - Term Partnership",
      description:
        "We build lasting partnerships through ongoing support, maintenance and scalable solutions that evolve with your business needs.",
      icon: asset("icon-value-partnership.svg"),
    },
  ],
};

export const missionContent: MissionContent = {
  accent: "IQSetters' Mission and Values",
  title: "Guiding Our Success",
  description:
    "iQSetters' objective is to transform industries with creative software solutions. We are dedicated to providing high - quality, cutting - edge CRM and applications that help organizations prosper in the digital age. We seek to be the catalyst for positive transformation and long - term success by encouraging creativity, embracing technology, and putting client happiness first.",
  values: [
    {
      title: "Excellence",
      description:
        "We uphold the highest standards in technology and service, delivering exceptional solutions that create lasting value.",
      icon: { src: asset("icon-mission-excellence.svg"), width: 47, height: 45 },
    },
    {
      title: "Innovation",
      description:
        "We embrace creativity, continuous learning and emerging technologies to deliver forward-thinking solutions.",
      icon: { src: asset("icon-mission-innovation.svg"), width: 47, height: 45 },
    },
    {
      title: "Integrity",
      description:
        "We build lasting trust through honesty, transparency and ethical practices, ensuring accountability and consistency in everything we do.",
      icon: { src: asset("icon-mission-integrity.svg"), width: 47, height: 37 },
    },
  ],
  action: { label: "Book a Personalized Demo", href: demoHref },
};

// Placeholder names and roles from the design; replace with the real team.
export const teamContent: TeamContent = {
  title: "Meet our",
  accent: "Team",
  description:
    "Meet the talented minds behind iQSetters, bringing together expertise, creativity and a shared passion for delivering innovative technology solutions.",
  members: [
    { name: "John Doe", role: "Frontend Developer", photo: { src: asset("team-1.webp"), width: 800, height: 800 } },
    { name: "John Doe", role: "Frontend Developer", photo: { src: asset("team-2.webp"), width: 800, height: 598 } },
    { name: "John Doe", role: "Frontend Developer", photo: { src: asset("team-3.webp"), width: 800, height: 534 }, focus: "57% 50%" },
    { name: "John Doe", role: "Frontend Developer", photo: { src: asset("team-4.webp"), width: 800, height: 534 } },
  ],
};
