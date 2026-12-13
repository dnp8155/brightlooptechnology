import SiteShell from "@/components/site/SiteShell";

export default function LegalPage({ title, intro, updated, sections }) {
  return (
    <SiteShell>
      <section className="brightloop-legal">
        <div className="container">
          <h1>{title}</h1>
          <p className="legal-intro">{intro}</p>
          <p className="legal-updated">Last updated: {updated}</p>
          <article>
            {sections.map((section) => (
              <div key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </div>
            ))}
          </article>
        </div>
      </section>
    </SiteShell>
  );
}