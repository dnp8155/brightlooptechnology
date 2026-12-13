import { createFileRoute } from "@tanstack/react-router";
import serviceHtml from "../../site-content/service.html?raw";
import StaticPage from "@/components/site/StaticPage";
import ServiceItemLinks from "@/components/site/ServiceItemLinks";
import { pageHead, SITE_URL } from "@/lib/seo";

// Kept in step with the service cards rendered on the page.
const SERVICES = [
  "Web Application Development",
  "Mobile App Development",
  "UI/UX Designing",
  "Custom Software & SaaS",
  "Custom CRM Development",
  "Custom Billing & Invoicing Software",
  "Inventory, GST & POS Billing",
  "Spreadsheet-to-Dashboard Conversion",
  "Business Management Dashboards",
  "Workflow Automation",
  "Custom Reporting & Analytics",
  "System Integration",
  "Business Automation",
  "Cloud Services",
  "DevOps & Automation",
  "Database Management",
  "Artificial Intelligence & Gen-AI",
  "IoT & Automation Services",
  "Search Engine Optimization (SEO)",
  "B2B Platform Optimization",
  "Performance Marketing",
  "Application Maintenance",
  "IT Consulting & Tech Support",
  "E-commerce Development",
  "WordPress & CMS Websites",
  "API Development & Integrations",
  "MVP & Product Engineering",
  "Legacy System Modernization",
  "Cybersecurity & VAPT",
  "Compliance & Security Audits",
  "Data Analytics & BI Dashboards",
  "Data Engineering & Warehousing",
  "QA & Automation Testing",
  "Hosting, Server & Email Setup",
  "IT Infrastructure & AMC",
  "Dedicated Developers & Teams",
  "Content Writing & Copywriting",
  "Email Marketing & Automation",
  "Social Media Management",
  "Branding & Graphic Design",
  "Video & Motion Graphics",
  "3D Character Design & Animation",
  "Conversion Rate Optimization",
];

// The same questions answered in the page's FAQ section.
const FAQS = [
  {
    question: "How long does a website or app take to build?",
    answer:
      "A landing page usually takes one to two weeks, a business website two to four weeks, an e-commerce store four to eight weeks, a web app eight to sixteen weeks and a mobile app ten to twenty weeks. Final dates are agreed in writing before development starts.",
  },
  {
    question: "Do I own the code and design after launch?",
    answer:
      "Yes. Source code, design files and account access are handed over at the end of the project, and domains and hosting stay in your name.",
  },
  {
    question: "Which technologies do you work with?",
    answer:
      "React and modern JavaScript for interfaces, PHP and Laravel or Node for backends, WordPress when a content-driven site fits better, and React Native or Flutter for mobile apps.",
  },
  {
    question: "Can you improve my existing site instead of rebuilding it?",
    answer:
      "Often yes. We start with a short audit of speed, structure and search visibility, then say honestly whether targeted fixes are enough or a rebuild is cheaper over the next year.",
  },
  {
    question: "What happens after the website goes live?",
    answer:
      "Every project includes a support window after launch for fixes. Optional maintenance then covers updates, backups, security checks and small changes, with no mandatory retainer.",
  },
  {
    question: "How do you keep me updated during the project?",
    answer:
      "One direct point of contact, a weekly written update on what moved and what is next, and a staging link you can open at any time.",
  },
  {
    question: "What do you need from me to start?",
    answer:
      "Your goal, any content or brand files you already have, access to your domain or hosting if it exists, and one person who can make decisions.",
  },
];

const serviceSchema = {
  "@type": "Service",
  "@id": `${SITE_URL}/service#service`,
  name: "Digital and IT services",
  serviceType: "Web, app, cloud, AI, marketing and IT support",
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: "Worldwide",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "BrightLoop service catalog",
    itemListElement: SERVICES.map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name, provider: { "@id": `${SITE_URL}/#organization` } },
    })),
  },
};

const faqSchema = {
  "@type": "FAQPage",
  "@id": `${SITE_URL}/service#faq`,
  mainEntity: FAQS.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export const Route = createFileRoute("/service")({
  head: () =>
    pageHead({
      path: "/service",
      title: "IT Services: Web, App, Cloud, AI, SEO & Support | BrightLoop",
      description:
        "BrightLoop Technology services: web and mobile apps, UI/UX design, cloud, AI automation, SEO, marketing and support, with typical timelines for each project type.",
      schema: [serviceSchema, faqSchema],
    }),
  component: ServicePage,
});

function ServicePage() {
  return (
    <>
      <StaticPage html={serviceHtml} />
      <ServiceItemLinks />
    </>
  );
}