import { createFileRoute, Link } from "@tanstack/react-router";
import SiteShell from "@/components/site/SiteShell";
import { ARTICLES } from "@/lib/articles";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/blog/")({
  head: () =>
    pageHead({
      path: "/blog",
      title: "Insights on web, dashboards and growth | BrightLoop Technology",
      description:
        "Practical notes from BrightLoop Technology projects: business dashboards, legacy rebuilds without losing rankings, and fixing a website before spending on ads.",
    }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <SiteShell>
      <section className="brightloop-legal">
        <div className="container">
          <h1>Insights</h1>
          <p className="legal-intro">
            Notes from our own projects: what actually decides whether a website, an internal
            dashboard or a campaign works for a business.
          </p>
          <article>
            {ARTICLES.map((article) => (
              <div key={article.slug}>
                <h2>
                  <Link to="/blog/$slug" params={{ slug: article.slug }}>
                    {article.title}
                  </Link>
                </h2>
                <p className="legal-updated">
                  {article.date} · {article.category}
                </p>
                <p>{article.excerpt}</p>
              </div>
            ))}
          </article>
        </div>
      </section>
    </SiteShell>
  );
}