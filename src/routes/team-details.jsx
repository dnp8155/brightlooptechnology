import { createFileRoute } from "@tanstack/react-router";
import teamDetailsHtml from "../../site-content/team-details.html?raw";
import StaticPage from "@/components/site/StaticPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/team-details")({
  head: () =>
    pageHead({
      path: "/team-details",
      title: "Team Profile | BrightLoop Technology",
      description:
        "Meet a BrightLoop Technology team member: their role, expertise and the kind of digital work they deliver for clients.",
    }),
  component: TeamDetailsPage,
});

function TeamDetailsPage() {
  return <StaticPage html={teamDetailsHtml} />;
}