export const siteConfig = {
  name: "RBM Digital Solution",
  title: "SaaS MVP, ERP & Next.js Development Agency",
  description:
    "RBM Digital Solution builds SaaS MVPs, ERP portals, and Next.js migrations for founders, operations teams, and agencies that need a working first release.",
  email: "contact@rbmdigitalsolution.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://rbmdigitalsolution.com",
  logo: "/images/rbm-logo-mark.webp",
  logoPng: "/images/rbm-logo-mark.png",
  calendlyUrl:
    process.env.NEXT_PUBLIC_CALENDLY_URL || "https://calendly.com/your-handle",
  web3FormsAccessKey: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "",
};

export const navItems = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Process", href: "/process" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
];
