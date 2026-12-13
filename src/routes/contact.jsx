import { createFileRoute } from "@tanstack/react-router";
import contactHtml from "../../site-content/contact.html?raw";
import StaticPage from "@/components/site/StaticPage";
import ContactFormEnhancer from "@/components/site/ContactFormEnhancer";
import { pageHead, SITE_URL, SITE_EMAIL, SITE_PHONE } from "@/lib/seo";

const contactSchema = {
  "@type": "ContactPage",
  "@id": `${SITE_URL}/contact#contactpage`,
  mainEntity: { "@id": `${SITE_URL}/#organization` },
  significantLink: `mailto:${SITE_EMAIL}`,
  about: {
    "@type": "Person",
    name: "Dipak Patel",
    email: SITE_EMAIL,
    telephone: SITE_PHONE,
    worksFor: { "@id": `${SITE_URL}/#organization` },
  },
};

export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead({
      path: "/contact",
      title: "Contact BrightLoop Technology | Start a Project",
      description:
        "Talk to Dipak Patel at BrightLoop Technology. Share your website, app, AI or marketing goal and get a clear next step, usually within 24 hours.",
      schema: [contactSchema],
    }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <StaticPage html={contactHtml} />
      <ContactFormEnhancer />
    </>
  );
}