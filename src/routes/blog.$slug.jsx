import { createFileRoute, notFound } from "@tanstack/react-router";
import ContentPage from "@/components/site/ContentPage";
import { getArticle } from "@/lib/articles";
import { SITE_URL, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const article = getArticle(params.slug);
    if (!article) throw notFound();
    return article;
  },
  head: ({ loaderData }) =>
    pageHead({
      path: `/blog/${loaderData?.slug ?? ""}`,
      title: `${loaderData?.title ?? "Insights"} | BrightLoop Technology`,
      description: loaderData?.excerpt ?? "",
      type: "article",
      schema: loaderData
        ? [
            {
              "@type": "Article",
              "@id": `${SITE_URL}/blog/${loaderData.slug}#article`,
              headline: loaderData.title,
              description: loaderData.excerpt,
              articleSection: loaderData.category,
              datePublished: "2026-11-19",
              author: { "@id": `${SITE_URL}/#organization` },
              publisher: { "@id": `${SITE_URL}/#organization` },
            },
          ]
        : [],
    }),
  component: ArticlePage,
});

function ArticlePage() {
  const article = Route.useLoaderData();
  return <ContentPage title={article.title} intro={article.intro} sections={article.sections} />;
}