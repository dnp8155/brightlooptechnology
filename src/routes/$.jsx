import { createFileRoute } from "@tanstack/react-router";
import notFoundHtml from "../../site-content/notfound.html?raw";
import StaticPage from "@/components/site/StaticPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/$")({
  head: () =>
    pageHead({
      path: "/404",
      robots: "noindex, follow",
      title: "Page Not Found | BrightLoop Technology",
      description:
        "This page does not exist. Explore BrightLoop Technology services, projects and contact options instead.",
    }),
  component: NotFoundPage,
});

function NotFoundPage() {
  return <StaticPage html={notFoundHtml} />;
}