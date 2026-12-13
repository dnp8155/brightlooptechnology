import { createFileRoute } from "@tanstack/react-router";
import projectHtml from "../../site-content/project.html?raw";
import StaticPage from "@/components/site/StaticPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/project")({
  head: () =>
    pageHead({
      path: "/project",
      title: "Projects & Case Studies | BrightLoop Technology",
      description:
        "See BrightLoop Technology work across websites, platforms, apps, automation and digital growth, including the systems we build and maintain for clients.",
    }),
  component: ProjectPage,
});

function ProjectPage() {
  return <StaticPage html={projectHtml} />;
}