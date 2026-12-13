import { createFileRoute } from "@tanstack/react-router";
import ContentPage from "@/components/site/ContentPage";
import { SITE_URL, pageHead } from "@/lib/seo";

const FAQS = [
  {
    question: "Do you work with manufacturers outside India?",
    answer:
      "Yes. Recent projects include an engineering firm serving Canada and the United States and luxury retail stores in the US. Content, delivery coverage and contact routes are planned per market.",
  },
  {
    question: "Can you work with our existing product data?",
    answer:
      "Yes. We can migrate data from spreadsheets, an ERP export or an older catalogue, then structure it into categories, applications and specification fields that buyers can actually filter and compare.",
  },
  {
    question: "Is the website built for technical SEO?",
    answer:
      "Every page is server-rendered with clean category URLs, structured data, a sitemap and fast image handling. Google Search Console and analytics are set up at launch so you can see which categories and queries bring enquiries.",
  },
  {
    question: "How long does a manufacturing website take?",
    answer:
      "A brochure-plus-catalogue site usually takes four to eight weeks. A build with a product database, portal logins or quotation logic takes longer and is planned in phases so useful parts go live early.",
  },
];

const SECTIONS = [
  {
    heading: "What industrial and B2B buyers check before they contact you",
    paragraphs: [
      "Industrial buying starts long before a call. Engineers, purchase managers and distributors compare suppliers online: what you manufacture, what you are certified for, where you deliver from and how quickly someone replies. If a manufacturer website cannot answer those checks in one place, the buyer moves to the next search result without telling you.",
    ],
    items: [
      "Product ranges with specifications, materials, sizes and tolerances",
      "Certifications, quality standards and testing documentation",
      "Plant capacity, machinery and production capability",
      "Industries served and reference installations",
      "Delivery coverage, export experience and lead times",
      "A named contact and a short, obvious enquiry route",
    ],
  },
  {
    heading: "What we build for manufacturers and trading companies",
    paragraphs: [
      "The structure follows the way buyers search: category first, then application, then product, then contact. Clean URLs and a sensible hierarchy matter as much as the design, because a catalogue that is hard to browse is also hard to crawl.",
    ],
    items: [
      "Category-led product catalogues with filters, specification tables and downloadable datasheets",
      "Enquiry and RFQ workflows that reach the right inbox or CRM instead of a shared mailbox",
      "Distributor, dealer and export pages with region-specific contact details",
      "Multilingual pages for export-focused businesses",
      "Fast, mobile-first pages that stay usable on slow factory-floor connections",
    ],
  },
  {
    heading: "Technical SEO for catalogue-heavy websites",
    paragraphs: [
      "Catalogue sites usually fail in search for structural reasons: thin duplicate pages, image-heavy templates that load slowly, and product lists that only exist after a script runs. Crawlers see the shell, not the catalogue.",
      "We fix the basics properly. Content is server-rendered, categories carry unique titles and descriptions, organisation and product structured data is published, sitemaps and canonical rules are set, and Core Web Vitals stay in the green so a page is ready before the buyer gives up. Search Console and analytics are verified at launch, so impressions, queries and enquiry sources are visible from week one.",
    ],
  },
  {
    heading: "How a manufacturing website project runs",
    items: [
      "Discovery and content audit: what buyers ask for, what already exists, what is missing",
      "Information architecture: categories, applications and enquiry paths",
      "Design and build, with your product data migrated or rebuilt",
      "Launch with Search Console verification, sitemap submission and measurement",
    ],
    paragraphs: [
      "You see the structure before design starts, so the expensive decisions are settled early. After launch we watch the enquiry path, not just the traffic numbers.",
    ],
  },
  {
    heading: "Recent industrial and B2B builds",
    links: [
      {
        label: "RD Enterprise",
        to: "/project",
        note: "Industrial filter bags for dust collection and air pollution control",
      },
      {
        label: "Maa Sales & Service",
        to: "/project",
        note: "Engine regeneration, precision engineering and component reconditioning",
      },
      {
        label: "Balvan Agro Seeds",
        to: "/project",
        note: "Hybrid seed varieties, seed spices and agricultural exports",
      },
      {
        label: "Prem Technology Inc.",
        to: "/project",
        note: "Structural engineering for transmission and heavy civil infrastructure",
      },
    ],
    paragraphs: [
      "Each of these started with the same question: what does a serious buyer need to see before they trust this company with an order? The full list, with screenshots and technology notes, is on the projects page.",
    ],
  },
  {
    heading: "Common questions",
    faqs: FAQS,
  },
  {
    heading: "Talk about your website",
    paragraphs: [
      "Send the site you have now, the products you sell and the markets you want to reach. You will get a straight read on what is blocking enquiries and what a rebuild would involve, before any commitment.",
    ],
  },
];

export const Route = createFileRoute("/manufacturing-websites")({
  head: () =>
    pageHead({
      path: "/manufacturing-websites",
      title: "Manufacturing & B2B Website Development | BrightLoop Technology",
      description:
        "How BrightLoop Technology builds manufacturer, trading and engineering websites: product catalogues, RFQ workflows, technical SEO and the details industrial buyers check before they make contact.",
      schema: [
        {
          "@type": "Service",
          "@id": `${SITE_URL}/manufacturing-websites#service`,
          name: "Manufacturing and B2B website development",
          serviceType: "Website development for manufacturers, traders and engineering firms",
          provider: { "@id": `${SITE_URL}/#organization` },
          areaServed: { "@type": "Place", name: "Worldwide" },
          audience: { "@type": "BusinessAudience", name: "Manufacturers, traders and industrial suppliers" },
          url: `${SITE_URL}/manufacturing-websites`,
        },
        {
          "@type": "FAQPage",
          "@id": `${SITE_URL}/manufacturing-websites#faq`,
          mainEntity: FAQS.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        },
      ],
    }),
  component: ManufacturingWebsitesPage,
});

function ManufacturingWebsitesPage() {
  return (
    <ContentPage
      title="Manufacturing and B2B website development"
      intro="Industrial buyers research suppliers online long before they send an enquiry. We build manufacturer, trading and engineering websites that answer those checks in one place, and give the buyer an obvious next step."
      sections={SECTIONS}
    />
  );
}