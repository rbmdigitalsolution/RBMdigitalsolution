import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How RBM Digital Solution handles information submitted through this website.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  const sections = [
    {
      title: "Information you submit",
      body: `When you use a contact or resource form, the information you enter is sent directly from your browser to Web3Forms and delivered to ${siteConfig.email}. This includes your name, email address, and any project or role details you provide.`,
    },
    {
      title: "Hidden tracking fields",
      body: "Forms include hidden fields such as the source page, service pillar, budget range, timeline, resource name, and current site URL when provided. These help route and understand an inquiry. They are not used to build advertising profiles.",
    },
    {
      title: "Storage and retention",
      body: "This website has no application database and does not store submissions on its own server. Submitted information lives in the email inbox and in the form provider’s delivery system until deleted according to your retention practices.",
    },
    {
      title: "Hosting and logs",
      body: "The site is hosted on Vercel. Standard infrastructure logs may contain technical request data such as IP address, browser information, and timestamps. These logs are used for delivery, security, and troubleshooting.",
    },
    {
      title: "Cookies and analytics",
      body: "This site does not set advertising cookies or embed third-party analytics scripts. If analytics are added later, this page will be updated.",
    },
    {
      title: "Your choices",
      body: `You can email ${siteConfig.email} to ask what information is held, request correction, or request deletion of a submitted inquiry, subject to applicable legal and operational requirements.`,
    },
    {
      title: "Contact",
      body: `Questions about this policy can be sent to ${siteConfig.email}.`,
    },
  ];

  return (
    <LegalPage
      title="Privacy Policy"
      crumbLabel="Privacy Policy"
      path="/privacy"
      lastUpdated="27 November 2026"
      badges={["No application database", "Direct form delivery", "No advertising cookies"]}
      sections={sections}
    />
  );
}
