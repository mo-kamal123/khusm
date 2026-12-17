import { heroContent } from "@/constants/home";
import { aboutContent } from "@/constants/about";
import { servicesContent } from "@/constants/services";
import { products, productsContent } from "@/constants/products";
import { processContent } from "@/constants/process";
import { whyUsContent } from "@/constants/why-us";
import { contactContent } from "@/constants/contact";
import { footerContent } from "@/constants/footer";
import { navigation, contact } from "@/constants/navigation";

// Keep existing English copy as the source; images stay in the asset catalogs.
const itemCopy = (items) => Object.fromEntries(items.map(({ id, title, name, category, description, features }) => [id,
  Object.fromEntries(Object.entries({ title, name, category, description, features }).filter(([, value]) => value !== undefined)),
]));

const en = {
  meta: { title: "KHUSM | Software Solutions", description: "KHUSM software development company. Thoughtful design and engineering for web, mobile, healthcare, and business." },
  common: {
    skip: "Skip to content", home: "KHUSM home", menu: "Menu", openNavigation: "Open navigation", closeNavigation: "Close navigation",
    mainNavigation: "Main navigation", mobileNavigation: "Mobile navigation", fallbackNavigation: "Mobile navigation fallback", explore: "Explore KHUSM",
    menuNote: "Software. Thoughtfully engineered.", socialMedia: "Social media", newTab: "{{label}} (opens in a new tab)",
    language: "Switch to Arabic", animationsOff: "Animations are off.", enableMotion: "Enable motion", logoShowcase: "Test logo showcase",
    pauseMotion: "Pause motion", resumeMotion: "Resume motion",
  },
  navigation, contactLink: contact,
  hero: { ...heroContent, purpose: "Design with purpose. Build with intent.", scroll: "Scroll to discover", edition: "A different perspective / KHUSM" },
  about: { ...aboutContent, imageAlt: "A team collaborating around a table with plans and digital tools" },
  services: { title: servicesContent.title, accent: servicesContent.accent, introduction: servicesContent.introduction, eyebrow: "02 / Our services", items: itemCopy(servicesContent.items) },
  products: { ...productsContent, items: itemCopy(products), scroll: "Scroll to explore", note: "Product portfolio / Illustrative imagery", view: "View details", viewLabel: "View details: {{name}}", close: "Close product details", features: "Product features", discuss: "Let’s talk about it" },
  process: { eyebrow: processContent.eyebrow, title: processContent.title, items: itemCopy(processContent.items), label: "Our development process", step: "Step {{number}}: {{title}}" },
  whyUs: { ...whyUsContent, brand: "Khusm", other: "Other Agencies", otherCircle: "Other Agency" },
  contact: { ...contactContent, description: "Have an idea in mind? Tell us a little about it, and let’s figure out the next step together." },
  form: { label: "Project inquiry", caption: "Tell us what you have in mind.", name: "Name", namePlaceholder: "Your full name", email: "Email", emailPlaceholder: "you@company.com", service: "Service", services: "Services", chooseService: "Choose a service", serviceError: "Please choose a service.", project: "Project", projectPlaceholder: "A little about your idea and what you’d like to achieve…", send: "Send Your Message" },
  footer: { ...footerContent, label: "Contact information", rights: "© 2026 Khusm. All rights reserved.", comingSoon: "{{label}} — profile coming soon", backToTop: "Back to top" },
};

export default en;
