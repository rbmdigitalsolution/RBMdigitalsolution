import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms for using the RBM Digital Solution website and requesting information.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  const sections = [
    {
      title: "Use of this site",
      body: "This website provides information about services, selected work, and free resources. You may read and share the pages for legitimate evaluation purposes. You may not copy the content as your own or use it to misrepresent another product or service.",
    },
    {
      title: "Inquiries are not contracts",
      body: "Submitting a form, sending an email, or booking a call does not create a service agreement. Scope, fees, timelines, deliverables, and responsibilities are agreed separately in writing before work begins.",
    },
    {
      title: "Project information",
      body: "Provide only information you are authorized to share. Do not send passwords, private keys, payment card details, or confidential customer data through the contact forms.",
    },
    {
      title: "Free resources",
      body: "Checklists and audit sheets are provided for general planning. They are not a substitute for a technical assessment of your specific system, data, or constraints.",
    },
    {
      title: "Third-party services",
      body: "Form delivery, hosting, and scheduling are provided by third parties. Availability and behavior of those services are governed by their own terms. The Calendly link opens an external scheduling page.",
    },
    {
      title: "Platform-source inquiries",
      body: "If you found this site through Upwork or another marketplace, reply on that platform before beginning an external conversation so the engagement remains compliant with the platform’s terms.",
    },
    {
      title: "Changes",
      body: `These terms may be updated as the site and services change. The current version is always available at ${siteConfig.url}/terms.`,
    },
    {
      title: "Contact",
      body: `Questions about these terms can be sent to ${siteConfig.email}.`,
    },
  ];

  return (
    <LegalPage
      title="Terms and Conditions"
      crumbLabel="Terms and Conditions"
      path="/terms"
      lastUpdated="27 November 2026"
      badges={["Information only", "No contract until written scope", "Platform-compliant inquiries"]}
      sections={sections}
    />
  );
}
