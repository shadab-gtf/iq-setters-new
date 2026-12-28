import type { ApplicationContent, ExpectContent, RolesContent } from "@/website/types/careers";
import type { HeroSectionData } from "@/website/types/hero";

export const careersHeroContent: HeroSectionData = {
  eyebrow: "Work with us",
  title: {
    start: "Build a Career",
    accent: "That Matters",
    end: "with iQSetters.",
  },
  description:
    "Join the fastest-growing digital transformation company in Noida. Whether you're a seasoned expert or an ambitious beginner, your journey starts here.",
};

export const expectContent: ExpectContent = {
  accent: "What to expect",
  title: "when you join",
  description:
    "We don't just build digital products. We build careers, in a team driven by purpose, powered by technology and focused on the future.",
  items: [
    {
      icon: "trophy",
      title: "Real challenges",
      description: "Work on problems that matter to real businesses, not practice projects. Your ideas get heard and put to use.",
    },
    {
      icon: "growth",
      title: "Skills that keep growing",
      description: "Learn every week, from the work and from the people around you. Growth here is continuous.",
    },
    {
      icon: "rocket",
      title: "Projects with impact",
      description: "Contribute to products that help businesses run better and, through them, touch people's lives.",
    },
  ],
};

export const rolesContent: RolesContent = {
  accent: "Open roles",
  title: "at iQSetters",
  allLabel: "All",
  departments: [
    { id: "engineering", label: "Engineering" },
    { id: "design", label: "Design" },
    { id: "sales", label: "Sales" },
    { id: "marketing", label: "Marketing" },
    { id: "support", label: "Support" },
  ],
  roles: [
    {
      id: "react-developer",
      title: "React Developer",
      department: "engineering",
      location: "Noida, full-time",
      experience: "2 to 4 years",
      type: "Full-time, on-site",
      details: {
        about: [
          "You'll build the websites and web apps our clients run their businesses on, from marketing sites to dashboards and customer portals.",
          "You'll work closely with our designers and backend team, own features from the first pull request to production, and help keep our front-end standards high.",
        ],
        responsibilities: [
          "Build responsive, accessible interfaces in React and Next.js from Figma designs.",
          "Connect front ends to REST and GraphQL APIs, and handle loading, empty and error states properly.",
          "Keep pages fast: watch Core Web Vitals, bundle size and image delivery.",
          "Review code, write tests for the parts that matter and improve shared components.",
          "Talk through trade-offs with designers and project managers before they become problems.",
        ],
        requirements: [
          "2 to 4 years of professional work with React and modern JavaScript or TypeScript.",
          "Strong HTML and CSS, including responsive layouts and Tailwind or a similar system.",
          "Experience with Next.js routing, data fetching and server rendering.",
          "Comfort with Git, pull requests and working from written tickets.",
        ],
        niceToHave: ["Animation with GSAP or Framer Motion.", "A basic understanding of SEO and analytics setup.", "Node.js or another backend language."],
      },
    },
    {
      id: "ui-ux-designer",
      title: "UI/UX Designer",
      department: "design",
      location: "Noida, full-time",
      experience: "1 to 3 years",
      type: "Full-time, on-site",
      details: {
        about: [
          "You'll shape how our clients' websites and apps look and work, from early wireframes to the final screens our developers build.",
          "You'll sit with clients to understand their customers, then turn that into clear, good-looking designs that are easy to build.",
        ],
        responsibilities: [
          "Design websites, dashboards and mobile app screens in Figma.",
          "Create wireframes, user flows and clickable prototypes to test ideas early.",
          "Build and maintain design systems with reusable components and tokens.",
          "Present work to clients, take feedback and explain your decisions.",
          "Hand off clean files and stay close to developers during the build.",
        ],
        requirements: [
          "1 to 3 years designing digital products, with a portfolio that shows your process.",
          "Strong Figma skills, including auto layout, components and variables.",
          "A good eye for typography, spacing and hierarchy.",
          "Working knowledge of accessibility and responsive design.",
        ],
        niceToHave: ["Motion design or prototyping in Figma or After Effects.", "Basic HTML and CSS.", "Experience running user interviews or usability tests."],
      },
    },
    {
      id: "crm-sales-executive",
      title: "CRM Sales Executive",
      department: "sales",
      location: "Gurgaon, full-time",
      experience: "1 to 2 years",
      type: "Full-time, on-site",
      details: {
        about: [
          "You'll help growing businesses find the right CRM and software setup, and guide them from the first call to a signed proposal.",
          "This role suits someone who enjoys conversations, listens well and likes understanding how a business actually runs.",
        ],
        responsibilities: [
          "Follow up on inbound leads and book discovery calls and demos.",
          "Understand each prospect's process and suggest the right CRM or software solution.",
          "Prepare proposals and quotes with the project team.",
          "Keep the pipeline up to date in our own CRM and report on it weekly.",
          "Stay in touch with clients after the sale and spot new opportunities.",
        ],
        requirements: [
          "1 to 2 years in B2B sales, ideally software, SaaS or IT services.",
          "Clear spoken and written English and Hindi.",
          "Comfort running video calls and product demos.",
          "Organised, with a habit of following up on time.",
        ],
        niceToHave: ["Hands-on experience with Zoho, HubSpot or Salesforce.", "Existing contacts among small and mid-sized businesses."],
      },
    },
    {
      id: "seo-specialist",
      title: "SEO Specialist",
      department: "marketing",
      location: "Noida, full-time",
      experience: "2 to 3 years",
      type: "Full-time, on-site",
      details: {
        about: [
          "You'll help our clients get found on Google, from technical fixes on their sites to content that answers what their customers search for.",
          "You'll work with our developers and writers, and report results to clients in plain language.",
        ],
        responsibilities: [
          "Run technical SEO audits and work with developers to fix what you find.",
          "Do keyword research and plan content around real search demand.",
          "Optimise pages, metadata, internal links and structured data.",
          "Set up and read Google Search Console, Analytics and rank tracking.",
          "Write monthly reports that show what changed and what comes next.",
        ],
        requirements: [
          "2 to 3 years of hands-on SEO work with results you can show.",
          "Good command of Search Console, GA4 and a tool such as Ahrefs or Semrush.",
          "Understanding of site speed, indexing, crawl budget and schema.",
          "Strong written English.",
        ],
        niceToHave: ["Local SEO and Google Business Profile experience.", "Basic HTML and familiarity with WordPress or Next.js sites."],
      },
    },
    {
      id: "customer-support-associate",
      title: "Customer Support Associate",
      department: "support",
      location: "Noida, full-time",
      experience: "Freshers welcome",
      type: "Full-time, on-site",
      details: {
        about: [
          "You'll be the first person our clients talk to when they need help with their website, app or software.",
          "We'll train you on our products and tools. What we're looking for is patience, clear communication and a wish to solve problems.",
        ],
        responsibilities: [
          "Answer client questions by phone, email and chat.",
          "Log issues clearly and pass them to the right team with the details they need.",
          "Follow up until every issue is resolved and the client is happy.",
          "Help keep our help articles and internal notes up to date.",
        ],
        requirements: [
          "A graduate degree in any field. Freshers are welcome.",
          "Clear spoken and written English and Hindi.",
          "Basic computer skills and comfort learning new software.",
          "A calm, friendly approach, even on busy days.",
        ],
      },
    },
  ],
  openApplication: {
    title: "Don't see your role?",
    description: "Send your CV anyway. We'll reach out when something fits.",
    action: "Send an open application",
  },
  emptyMessage: "No open roles in this team right now.",
  detail: {
    cue: "Job description",
    responsibilities: "What you'll do",
    requirements: "What we're looking for",
    niceToHave: "Nice to have",
    perksTitle: "What you get",
    perks: [
      "Real client projects from your first week",
      "Mentoring from senior team members",
      "Paid learning and certification support",
      "Performance reviews twice a year",
      "Health insurance and paid leave",
    ],
    summaryTitle: "Role at a glance",
    location: "Location",
    experience: "Experience",
    type: "Type",
    apply: "Apply for this role",
    close: "Close job description",
  },
};

export const applicationContent: ApplicationContent = {
  accent: "Send your",
  title: "application",
  description: "Pick a role, attach your CV and add anything you want us to know.",
  contact: { label: "Questions about joining?", phone: "+91 89294 06040" },
  openRoleLabel: "Open application",
  experienceOptions: ["Fresher", "Less than 1 year", "1 to 2 years", "2 to 4 years", "4 to 6 years", "6+ years"],
  success: {
    title: "Application sent",
    description: "Thanks for applying. Our team reads every application and will get back to you within a few working days.",
    again: "Send another application",
  },
};
