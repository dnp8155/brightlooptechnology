import { createFileRoute } from "@tanstack/react-router";
import LegalPage from "@/components/site/LegalPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead({
      path: "/privacy",
      title: "Privacy Policy | BrightLoop Technology",
      description:
        "How BrightLoop Technology collects, uses and protects the information you share through this website and during a project.",
    }),
  component: PrivacyPage,
});

const SECTIONS = [
  {
    heading: "1. Who we are",
    paragraphs: [
      "BrightLoop Technology builds websites, apps, cloud systems, automation and digital marketing for businesses. This policy explains what information we collect and how we handle it.",
      "You can reach us about anything here at brightlooptechnology@gmail.com or 8155069901.",
    ],
  },
  {
    heading: "2. Information you give us",
    paragraphs: [
      "When you submit the project form, the newsletter form or contact us directly, we receive the details you enter: your name, email address, phone number, project type, budget, timeline and your message.",
      "If you become a client, we may also hold billing details, project documentation and the accounts or access we need to deliver the work.",
    ],
  },
  {
    heading: "3. Information collected automatically",
    paragraphs: [
      "Our hosting and analytics tools may record standard technical information such as browser type, device type, approximate location, referring page and the pages you visit.",
      "This information is used in aggregate to understand what is useful on the site and to keep it secure and fast.",
    ],
  },
  {
    heading: "4. How we use your information",
    paragraphs: [
      "We use your information to reply to your enquiry, prepare proposals, deliver and support projects, send updates you asked for, invoice for work and keep accurate business records.",
      "We do not sell your personal information, and we do not add you to marketing lists without your consent.",
    ],
  },
  {
    heading: "5. Cookies and similar technologies",
    paragraphs: [
      "The site uses essential cookies needed for it to work, and may use analytics cookies to measure traffic. You can block or delete cookies in your browser settings; essential parts of the site may then behave differently.",
    ],
  },
  {
    heading: "6. Sharing with others",
    paragraphs: [
      "We share information only with service providers that help us operate, such as hosting, email, analytics, payment and project management tools. They receive only what they need and are bound to protect it.",
      "We may also disclose information where the law requires it, or to protect our legal rights.",
    ],
  },
  {
    heading: "7. How long we keep it",
    paragraphs: [
      "Enquiries are kept for as long as needed to respond and follow up. Project and billing records are kept for the period required by accounting and tax rules. Newsletter details are kept until you unsubscribe.",
    ],
  },
  {
    heading: "8. Your choices and rights",
    paragraphs: [
      "You can ask us for a copy of the personal information we hold about you, ask us to correct it, or ask us to delete it where we do not need to keep it.",
      "You can unsubscribe from our emails at any time using the link in the message or by writing to us. We respond to requests within a reasonable period.",
    ],
  },
  {
    heading: "9. Security",
    paragraphs: [
      "We use reputable hosting, encrypted connections, access controls and regular updates to protect the information we hold. No system is completely secure, so we recommend you avoid sending sensitive documents until we have agreed a secure channel.",
    ],
  },
  {
    heading: "10. Children",
    paragraphs: [
      "Our services are intended for businesses and are not directed at children under 16. We do not knowingly collect their personal information.",
    ],
  },
  {
    heading: "11. International transfers",
    paragraphs: [
      "Some of our service providers store data outside India. Where that happens, we rely on providers that apply recognised data protection safeguards.",
    ],
  },
  {
    heading: "12. Changes to this policy",
    paragraphs: [
      "If we change how we handle personal information, we will update this page and the date shown above. Significant changes will be highlighted on the site.",
    ],
  },
];

function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="What we collect through this website and during a project, why we need it, and the choices you have."
      updated="18 November 2026"
      sections={SECTIONS}
    />
  );
}