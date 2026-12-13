import { createFileRoute } from "@tanstack/react-router";
import teamMemberHtml from "../../site-content/team-member.html?raw";
import StaticPage from "@/components/site/StaticPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/team-member")({
  head: () =>
    pageHead({
      path: "/team-member",
      title: "Our Team | BrightLoop Technology",
      description:
        "The designers, engineers and marketers behind BrightLoop Technology, and the digital systems they build for clients.",
    }),
  component: TeamMemberPage,
});

function TeamMemberPage() {
  return <StaticPage html={teamMemberHtml} />;
}