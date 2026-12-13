import { createFileRoute } from "@tanstack/react-router";
import homeHtml from "../../site-content/home.html?raw";
import StaticPage from "@/components/site/StaticPage";
import { pageHead, SITE_URL } from "@/lib/seo";

// Mirrors the FAQ section shown on this page, so the answers are eligible for rich results.
const FAQS = [
  {
    question: "How long does a website or app project take?",
    answer:
      "Most projects start with a short discovery call, then we define scope, timeline, and launch milestones. Smaller websites can move quickly, while apps and automation systems need a deeper planning phase.",
  },
  {
    question: "Can you improve an existing website?",
    answer:
      "Yes. We can audit your current site, improve speed, redesign key pages, fix user flow issues, and connect better tracking without starting from zero.",
  },
  {
    question: "Do you help after launch?",
    answer:
      "Yes. After launch, we can support updates, performance checks, fixes, new features, analytics review, and small improvements as your business grows.",
  },
  {
    question: "Can you connect automations and dashboards?",
    answer:
      "We can connect forms, CRMs, databases, reports, and internal workflows so your team spends less time moving data manually.",
  },
  {
    question: "What do you need to start?",
    answer:
      "A goal, a rough idea of your budget and timeline, and access to any existing website, brand files, tools, or content you already use.",
  },
  {
    question: "Do you work with small businesses?",
    answer:
      "Yes. We keep the process practical and scalable, so small teams can launch useful systems first and improve them step by step.",
  },
];

const faqSchema = {
  "@type": "FAQPage",
  "@id": `${SITE_URL}/#faq`,
  mainEntity: FAQS.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
};

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      path: "/",
      title: "BrightLoop Technology | Websites, Apps, AI & Digital Growth",
      description:
        "BrightLoop Technology builds websites, mobile apps, custom software, cloud systems, AI automation and digital growth campaigns for modern businesses.",
      schema: [faqSchema],
    }),
  component: HomePage,
});

function HomePage() {
  return <StaticPage html={homeHtml} />;
}