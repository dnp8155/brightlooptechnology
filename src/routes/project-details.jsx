import { createFileRoute } from "@tanstack/react-router";
import projectDetailsHtml from "../../site-content/project-details.html?raw";
import StaticPage from "@/components/site/StaticPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/project-details")({
  head: () =>
    pageHead({
      path: "/project-details",
      title: "Project Case Study | BrightLoop Technology",
      description:
        "A closer look at a BrightLoop Technology project: the brief, the build, the technology used and the result delivered for the client.",
    }),
  component: ProjectDetailsPage,
});

function ProjectDetailsPage() {
  return <StaticPage html={projectDetailsHtml} />;
}