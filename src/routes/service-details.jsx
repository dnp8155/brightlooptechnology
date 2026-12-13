import { createFileRoute } from "@tanstack/react-router";
import serviceDetailsHtml from "../../site-content/service-details.html?raw";
import StaticPage from "@/components/site/StaticPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/service-details")({
  head: () =>
    pageHead({
      path: "/service-details",
      title: "Service Details | How We Deliver Projects | BrightLoop",
      description:
        "How a BrightLoop Technology engagement runs, from scope and design review through development, testing, launch and handover.",
    }),
  component: ServiceDetailsPage,
});

function ServiceDetailsPage() {
  return <StaticPage html={serviceDetailsHtml} />;
}