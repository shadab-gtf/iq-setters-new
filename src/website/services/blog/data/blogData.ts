import { contactHref } from "@/website/services/data/siteLinks";
import type { BlogArticleLabels, BlogListContent, BlogPost, BlogTopic } from "@/website/types/blog";

export const blogTopics: readonly BlogTopic[] = [
  { id: "web-design", label: "Web Design" },
  { id: "seo", label: "SEO" },
  { id: "analytics", label: "Analytics" },
  { id: "mobile-apps", label: "Mobile Apps" },
  { id: "ecommerce", label: "E-commerce" },
];

export const blogListContent: BlogListContent = {
  hero: {
    eyebrow: "Our blog",
    title: {
      start: "Insights from",
      accent: "the iQSetters Team",
      end: "on Growing Your Business Online.",
    },
    description: "Ideas and practical advice on websites, SEO, analytics, apps and running a business online.",
  },
  featuredSlug: "importance-of-responsive-web-design",
  featuredLabel: "Featured article",
  articlesTitle: "All articles",
  allLabel: "All",
  perPage: 6,
  emptyMessage: "No articles in this topic yet. Check back soon.",
};

export const blogArticleLabels: BlogArticleLabels = {
  writtenBy: "Written by",
  published: "Published",
  topic: "Topic",
  copyLink: "Copy link",
  copied: "Link copied",
  share: "Share",
  relatedAccent: "Keep reading",
  relatedTitle: "related articles",
  previous: "Previous articles",
  next: "Next articles",
  backToBlog: "All articles",
};

const quote = (title: string, description: string) => ({ title, description, action: { label: "Get a quote", href: contactHref } });

export const blogPosts: readonly BlogPost[] = [
  {
    slug: "importance-of-responsive-web-design",
    topic: "web-design",
    date: "2024-04-08",
    author: "Mr. Akshay",
    title: "The Importance of Responsive Web Design in Today's Digital Landscape",
    heroTitle: { start: "The Importance of", accent: "Responsive Web Design", end: "in Today's Digital Landscape" },
    excerpt: "Most of your visitors arrive on a phone. Here's why a site that adapts to every screen matters for your customers and for search.",
    image: { src: "/design/blog/responsive-web-design.webp", alt: "The same website layout shown on a desktop browser, a tablet and a phone" },
    lead: "More than half of all web traffic now comes from phones. If your website only looks right on a desktop, most of your visitors are getting a worse version of your business.",
    content: `
      <p>Responsive web design means one website that rearranges itself to fit whatever screen it's on. Text stays readable, buttons stay easy to tap and images resize without breaking the layout. Visitors never need to pinch, zoom or scroll sideways to find what they came for.</p>
      <h2>Better for the people using it</h2>
      <p>People decide within seconds whether to stay on a page. A cramped layout, tiny text or a menu that won't open on a phone sends them straight back to the search results, usually to a competitor. A site that works well on every device keeps them reading, comparing and getting in touch.</p>
      <p>It also builds trust. A polished mobile experience tells customers you care about the details, which is exactly what they want from the business they're about to pay.</p>
      <h2>Better for search</h2>
      <p>Google indexes the mobile version of your site first. If that version is slow, hard to use or missing content, your rankings suffer on every device. A responsive site serves the same content at the same address everywhere, which makes it simpler for search engines to crawl and understand.</p>
      <h2>What to check on your own site</h2>
      <p>Open your website on your phone and go through it the way a new customer would. Then check these points:</p>
      <ul><li>Text is readable without zooming, at 16px or larger.</li><li>Buttons and links are big enough to tap, with space between them.</li><li>Images and videos fit the screen and load quickly.</li><li>Menus open and close easily with one thumb.</li><li>Forms are short and use the right keyboard for each field.</li><li>Nothing scrolls sideways on a phone.</li></ul>
      <p>If any of these fail, your site is costing you enquiries. The good news is that a responsive redesign usually pays for itself quickly in more calls, forms and sales.</p>
    `,
    cta: quote("Need a responsive website?", "We design and build websites that work on every screen."),
  },
  {
    slug: "landing-pages-that-convert",
    topic: "web-design",
    date: "2024-03-21",
    author: "Neha Sharma",
    title: "Seven Landing Page Habits That Turn Visitors into Customers",
    heroTitle: { start: "Seven", accent: "Landing Page Habits", end: "That Turn Visitors into Customers" },
    excerpt: "A landing page has one job. These seven habits help it do that job well, from the headline to the form.",
    image: { src: "/design/blog/landing-pages-that-convert.webp", alt: "A landing page with a clear headline, a red call-to-action button and a cursor about to click it" },
    lead: "A landing page isn't a mini website. It exists to get one action from one kind of visitor, and everything on it should help with that.",
    content: `
      <h2>Start with the promise</h2>
      <p>Your headline should say what the visitor gets, in their words. If they clicked an ad for "GST billing software", the page should open by talking about GST billing, not your company history.</p>
      <h2>Make the next step obvious</h2>
      <p>Use one main call to action and repeat it as the page goes on. Give the button a clear label like "Book a free demo" rather than "Submit", and make it the strongest colour on the page.</p>
      <h2>Prove it</h2>
      <p>Reviews, client logos, numbers and short case studies answer the question every visitor has: does this actually work for people like me?</p>
      <ul><li>One goal and one main call to action.</li><li>A headline that matches the ad or link that brought people here.</li><li>Benefits before features.</li><li>Real proof: reviews, logos or results.</li><li>A short form that asks only for what you need.</li><li>Fast loading on mobile data.</li><li>No main navigation to wander off through.</li></ul>
    `,
    cta: quote("Want a landing page that converts?", "We plan, write and build pages around a single goal."),
  },
  {
    slug: "why-website-speed-matters",
    topic: "web-design",
    date: "2024-02-12",
    author: "Mr. Akshay",
    title: "Why Website Speed Matters More Than You Think",
    heroTitle: { start: "Why", accent: "Website Speed", end: "Matters More Than You Think" },
    excerpt: "Every extra second of loading costs you visitors. Here's what slows sites down and the fixes that make the biggest difference.",
    image: { src: "/design/blog/website-speed.webp", alt: "A web page next to a speed gauge with its needle near the fast end" },
    lead: "A slow website loses people before they've seen a single word. On mobile, many visitors leave if a page takes more than three seconds to appear.",
    content: `
      <p>Speed affects more than patience. Google uses page experience, including loading speed, as a ranking signal, and faster pages consistently see more enquiries and sales.</p>
      <h2>What usually slows a site down</h2>
      <p>The common culprits are large images, too many plugins or scripts, cheap hosting and fonts or videos that load before anything else. Most sites have at least two of these.</p>
      <h2>Fixes with the biggest payoff</h2>
      <ul><li>Serve images in modern formats like WebP, at the size they're shown.</li><li>Lazy-load images and videos further down the page.</li><li>Remove plugins and tracking scripts you no longer use.</li><li>Use good hosting with a CDN close to your customers.</li><li>Measure with PageSpeed Insights before and after each change.</li></ul>
    `,
    cta: quote("Is your website slow?", "We audit, fix and rebuild sites to load fast on every connection."),
  },
  {
    slug: "seo-basics-for-small-business",
    topic: "seo",
    date: "2024-03-30",
    author: "Rahul Verma",
    title: "SEO Basics Every Small Business Owner Should Know",
    heroTitle: { start: "", accent: "SEO Basics", end: "Every Small Business Owner Should Know" },
    excerpt: "You don't need to be an expert to get found on Google. Start with these foundations and build from there.",
    image: { src: "/design/blog/seo-basics-for-small-business.webp", alt: "A search bar above a list of results, with the top result highlighted in red" },
    lead: "Search engine optimisation sounds technical, but most of it comes down to one idea: make it easy for Google to understand your pages, and make those pages worth recommending.",
    content: `
      <h2>Know what your customers search for</h2>
      <p>Write down the questions customers ask you on calls and in your shop. Those are the phrases they type into Google. Tools like Google Search Console show which searches already bring people to your site.</p>
      <h2>Give every page a clear job</h2>
      <p>Each important service deserves its own page with a descriptive title, a clear heading and enough useful detail to answer the searcher's question properly.</p>
      <h2>Cover the technical basics</h2>
      <ul><li>A unique title and meta description on every page.</li><li>One clear H1 heading per page.</li><li>Fast loading and a mobile-friendly layout.</li><li>An XML sitemap submitted to Search Console.</li><li>Descriptive alt text on images.</li><li>Internal links between related pages.</li></ul>
      <p>SEO takes months, not days, but the work compounds. Pages that rank keep bringing in customers long after they're written.</p>
    `,
    cta: quote("Want to rank higher on Google?", "Our SEO team finds what's holding your site back and fixes it."),
  },
  {
    slug: "local-seo-google-business-profile",
    topic: "seo",
    date: "2024-01-18",
    author: "Rahul Verma",
    title: "Local SEO: Getting the Most from Your Google Business Profile",
    heroTitle: { start: "Local SEO: Getting the Most from Your", accent: "Google Business Profile", end: "" },
    excerpt: "When people search for a business near them, your Google Business Profile is often the first thing they see.",
    image: { src: "/design/blog/local-seo-google-business-profile.webp", alt: "A map with a red location pin next to a business card showing a four-star rating" },
    lead: "\"Near me\" searches keep growing every year. A complete, active Google Business Profile is the cheapest way to show up for them.",
    content: `
      <h2>Fill in everything</h2>
      <p>Add your exact business name, address, phone number, hours, categories, services and photos. Profiles with complete information get far more calls and direction requests.</p>
      <h2>Ask for reviews, and reply to them</h2>
      <p>Reviews are one of the strongest local ranking signals. Ask happy customers with a direct link, and reply to every review, good or bad, politely and quickly.</p>
      <ul><li>The same name, address and phone number everywhere online.</li><li>The right primary category for your business.</li><li>Fresh photos of your work, team and premises.</li><li>Regular posts about offers, news and events.</li><li>Replies to every review within a few days.</li></ul>
    `,
    cta: quote("Want more local customers?", "We set up and manage Google Business Profiles that bring in calls."),
  },
  {
    slug: "google-analytics-4-guide",
    topic: "analytics",
    date: "2024-03-08",
    author: "Priya Singh",
    title: "A Plain-English Guide to Google Analytics 4",
    heroTitle: { start: "A Plain-English Guide to", accent: "Google Analytics 4", end: "" },
    excerpt: "GA4 can feel overwhelming. Here are the few reports that actually matter for a small business, and how to read them.",
    image: { src: "/design/blog/google-analytics-4-guide.webp", alt: "An analytics dashboard with summary tiles, a rising red line chart and a bar chart" },
    lead: "Google Analytics 4 records almost everything that happens on your website. The trick is ignoring most of it and watching the handful of numbers that tell you whether your site is working.",
    content: `
      <h2>Where your visitors come from</h2>
      <p>The Traffic acquisition report shows whether people found you through Google search, ads, social media or by typing your address. It tells you which marketing is pulling its weight.</p>
      <h2>What they do once they arrive</h2>
      <p>The Pages and screens report shows your most visited pages and how long people stay. Pages with lots of visits but little engagement are your best candidates for improvement.</p>
      <h2>Set up key events</h2>
      <p>Mark the actions that matter to your business, such as form submissions, calls and purchases, as key events. Without them, you can see traffic but not results.</p>
      <ul><li>Link GA4 with Google Search Console and Google Ads.</li><li>Mark form submissions, calls and purchases as key events.</li><li>Exclude your own office's traffic.</li><li>Check the acquisition and pages reports once a month.</li></ul>
    `,
    cta: quote("Not sure your analytics are set up right?", "We configure GA4 so you can see what's working at a glance."),
  },
  {
    slug: "track-website-conversions",
    topic: "analytics",
    date: "2023-12-14",
    author: "Priya Singh",
    title: "How to Track the Conversions That Actually Matter",
    heroTitle: { start: "How to Track the", accent: "Conversions", end: "That Actually Matter" },
    excerpt: "Page views don't pay the bills. Learn how to measure the enquiries, calls and sales your website brings in.",
    image: { src: "/design/blog/track-website-conversions.webp", alt: "A conversion funnel narrowing to a red step, beside a donut chart and a completed check" },
    lead: "Traffic is easy to grow and easy to misread. What matters is how many visitors take the step that leads to revenue.",
    content: `
      <h2>Decide what a conversion is</h2>
      <p>For most service businesses, it's a form submission, a phone call or a WhatsApp message. For shops, it's a purchase. Write these down before you touch any tracking code.</p>
      <h2>Map the funnel</h2>
      <p>List the steps between landing on your site and converting. Measuring each step shows exactly where people drop out, which is where improvements pay off most.</p>
      <ul><li>Track form submissions on the thank-you page or with an event.</li><li>Track clicks on phone numbers and WhatsApp links.</li><li>Use UTM tags on links in emails, ads and social posts.</li><li>Review conversion rates by traffic source each month.</li></ul>
    `,
    cta: quote("Want to know what your website earns?", "We set up conversion tracking from first click to sale."),
  },
  {
    slug: "native-vs-cross-platform-apps",
    topic: "mobile-apps",
    date: "2024-02-27",
    author: "Mr. Akshay",
    title: "Native or Cross-Platform: Choosing the Right Way to Build Your App",
    heroTitle: { start: "", accent: "Native or Cross-Platform:", end: "Choosing the Right Way to Build Your App" },
    excerpt: "Should you build separate iOS and Android apps, or one app for both? Here's how to decide.",
    image: { src: "/design/blog/native-vs-cross-platform-apps.webp", alt: "Two smartphones showing app screens, with a notification card and a five-star rating" },
    lead: "The way you build your app affects its cost, its speed to market and how it feels in people's hands. There's no single right answer, but there is usually a right answer for you.",
    content: `
      <h2>Native apps</h2>
      <p>Native apps are built separately for iOS and Android. They get the best performance and the newest platform features first, but you pay for two codebases.</p>
      <h2>Cross-platform apps</h2>
      <p>Frameworks like React Native and Flutter let one codebase run on both platforms. For most business apps they're fast enough, cheaper to build and easier to maintain.</p>
      <h2>How to choose</h2>
      <ul><li>Go cross-platform for most business, booking and e-commerce apps.</li><li>Go native for heavy graphics, AR or deep hardware access.</li><li>Consider your budget for updates, not just the first build.</li><li>Start with the platform most of your customers use.</li></ul>
    `,
    cta: quote("Planning a mobile app?", "We help you choose the right approach and build it end to end."),
  },
  {
    slug: "mobile-app-launch-checklist",
    topic: "mobile-apps",
    date: "2023-11-22",
    author: "Neha Sharma",
    title: "The Mobile App Launch Checklist We Use with Every Client",
    heroTitle: { start: "The", accent: "Mobile App Launch Checklist", end: "We Use with Every Client" },
    excerpt: "A smooth launch takes more than submitting to the app stores. Here's the checklist we run through before every release.",
    image: { src: "/design/blog/mobile-app-launch-checklist.webp", alt: "A phone showing a progress ring next to a checklist with three items ticked in red" },
    lead: "Launch day is when real users find the problems your team missed. A careful checklist catches most of them first.",
    content: `
      <h2>Before you submit</h2>
      <ul><li>Test on real devices, including older and smaller phones.</li><li>Check every screen with a slow connection and with none.</li><li>Prepare store screenshots, descriptions and a privacy policy.</li><li>Set up crash reporting and analytics.</li><li>Plan how users will reach support from inside the app.</li></ul>
      <h2>After launch</h2>
      <p>Watch crash reports and reviews closely for the first two weeks. Ship a quick fix release if needed: early users forgive bugs that get fixed fast, but not ones that linger.</p>
    `,
    cta: quote("Getting ready to launch an app?", "We test, publish and support apps on both app stores."),
  },
  {
    slug: "ecommerce-product-pages",
    topic: "ecommerce",
    date: "2024-01-30",
    author: "Neha Sharma",
    title: "What Makes a Product Page Sell",
    heroTitle: { start: "What Makes a", accent: "Product Page", end: "Sell" },
    excerpt: "Your product page does the job of a salesperson. These details help shoppers feel sure enough to buy.",
    image: { src: "/design/blog/ecommerce-product-pages.webp", alt: "An online shop page with three product cards and a shopping cart showing an item" },
    lead: "Online shoppers can't touch, try or ask questions in person. A good product page answers those questions before they're asked.",
    content: `
      <h2>Show the product properly</h2>
      <p>Use several sharp photos from different angles, with zoom, and a short video where it helps. Show scale, texture and the product in use.</p>
      <h2>Remove doubt</h2>
      <p>Make price, delivery time, return policy and stock levels clear near the buy button. Surprises at checkout are the top reason carts get abandoned.</p>
      <ul><li>Clear photos with zoom and a short video.</li><li>A description that leads with benefits.</li><li>Price, delivery and returns next to the buy button.</li><li>Customer reviews with photos.</li><li>A sticky add-to-cart button on mobile.</li></ul>
    `,
    cta: quote("Want an online store that sells?", "We design and build e-commerce sites that turn browsers into buyers."),
  },
  {
    slug: "checkout-that-sells",
    topic: "ecommerce",
    date: "2023-10-16",
    author: "Mr. Akshay",
    title: "Fixing Checkout: Small Changes That Recover Lost Sales",
    heroTitle: { start: "Fixing", accent: "Checkout:", end: "Small Changes That Recover Lost Sales" },
    excerpt: "Most online carts are abandoned before payment. These checkout fixes win back a surprising share of them.",
    image: { src: "/design/blog/checkout-that-sells.webp", alt: "A phone showing a payment card and checkout button, beside an order tracking timeline" },
    lead: "Shoppers who reach checkout have already decided to buy. Losing them there is the most expensive leak in any online store.",
    content: `
      <h2>Make it short</h2>
      <p>Allow guest checkout, ask only for the details you need and fill in the city and state from the PIN code. Every extra field costs you buyers.</p>
      <h2>Offer the payments people use</h2>
      <p>In India that means UPI, cards, net banking, wallets and often cash on delivery. Show the options early so nobody is surprised at the last step.</p>
      <ul><li>Guest checkout, with an account optional afterwards.</li><li>UPI, cards, wallets and cash on delivery.</li><li>Total cost, including delivery, shown before payment.</li><li>Trust signals like secure-payment badges and a support number.</li><li>Abandoned-cart reminders by email or WhatsApp.</li></ul>
    `,
    cta: quote("Losing sales at checkout?", "We streamline checkouts and payment flows for online stores."),
  },
];
