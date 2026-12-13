import { createFileRoute } from "@tanstack/react-router";
import aboutHtml from "../../site-content/about.html?raw";
import StaticPage from "@/components/site/StaticPage";
import { pageHead, SITE_URL } from "@/lib/seo";

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About BrightLoop Technology",
  url: `${SITE_URL}/about`,
  description:
    "Meet the BrightLoop Technology team and see how we plan, design, build, launch and support websites, apps and digital systems for businesses worldwide.",
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "About", item: `${SITE_URL}/about` },
    ],
  },
};

export const Route = createFileRoute("/about")({
  head: () => ({
    ...pageHead({
      path: "/about",
      title: "About BrightLoop Technology | Team & Delivery Process",
      description:
        "Meet the BrightLoop Technology team and see how we plan, design, build, launch and support websites, apps and digital systems for businesses worldwide.",
    }),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(aboutSchema) }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return <StaticPage html={aboutHtml} />;
}
